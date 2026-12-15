---
schema_version: "2.0.0"
id: "tech:heroku"
record_revision: 3
kind: "cloud_service"
name: "Heroku"
aliases: []
summary: "Managed PaaS from Heroku (Salesforce) hosting apps built from source or containers on dynos, with add-ons, config vars, pipelines, and Git/CLI/container deploys."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "containers", "cli-first", "api-first"]
maintainer:
  name: "Heroku (Salesforce)"
  type: "company"
  url: "https://www.heroku.com"
external_ids:
  github_repo: "heroku/cli"
links:
  official_site: "https://www.heroku.com/"
  documentation: "https://devcenter.heroku.com/"
  repository: "https://github.com/heroku/cli"
  changelog: "https://github.com/heroku/cli/releases"
  pricing: "https://www.heroku.com/pricing"
  security_advisories: null
license:
  spdx: "ISC"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "PaaS billed per dyno and managed data service; Cedar dyno types and monthly prices verified on the official pricing page."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002", "ev-004"]
  tiers:
    - name: "Eco"
      price_usd_month: 5
      summary: "$5/month per dyno; 0.5 GB RAM, sleeps after 30 minutes of inactivity."
    - name: "Basic"
      price_usd_month: 7
      summary: "$7/month per dyno; 0.5 GB RAM, always on."
    - name: "Standard-1X"
      price_usd_month: 25
      summary: "$25/month per dyno; 0.5 GB RAM."
    - name: "Standard-2X"
      price_usd_month: 50
      summary: "$50/month per dyno; 1 GB RAM."
    - name: "Performance-M"
      price_usd_month: 250
      summary: "$250/month per dyno; 2.5 GB RAM, dedicated compute."
    - name: "Performance-L"
      price_usd_month: 500
      summary: "$500/month per dyno; 14 GB RAM, dedicated compute."
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted PaaS rolls continuously; heroku CLI is an open-source client, but the hosting service license is recorded as unknown."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: 11.15.0
  lts: null
  tracked_majors:
    - major: "11"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "You want a hands-off PaaS for web apps/workers: push source (or container images), set config vars, and let Heroku build, run, and scale dynos with add-ons."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need raw VMs/GPUs, custom kernels/networking, or full control of the runtime/container stack that cloud VMs or Kubernetes give you."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fastest path from code to a running service with add-ons/ecosystem, traded against dyno/runtime constraints and per-process pricing at scale."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Heroku container-stack deploys run OCI images on dynos, so Docker-built images are a supported deployment path."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The Heroku Terraform provider manages apps, add-ons, config vars, and pipelines through the Heroku API."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:render"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Heroku and Render are both platform-as-a-service hosts for deploying applications without managing servers."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "outbound_network"]
  trust_notes: "Heroku API keys can deploy code and read config vars (which hold secrets): use per-app/CI scoped keys, keep config vars out of Git, and review app collaborators/permissions."
evidence:
  - id: "ev-001"
    claim: "Official Heroku site describes its PaaS, dynos, add-ons, and pricing; specific current prices are not pinned in this entry."
    source_url: "https://www.heroku.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Heroku Dev Center documentation covers builds, dynos, config vars, container deploys, pipelines, add-ons, and the CLI."
    source_url: "https://devcenter.heroku.com/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official heroku/cli LICENSE file states the ISC License terms for the Heroku CLI."
    source_url: "https://raw.githubusercontent.com/heroku/cli/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: Official Heroku pricing page lists Eco, Basic, Standard and Performance dyno types priced per month (accessed 2026-12-12).
    source_url: https://www.heroku.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-12'
  - id: "ev-005"
    claim: "Official heroku/cli release v11.15.0 confirms latest stable version 11.15.0 of the CLI."
    source_url: "https://github.com/heroku/cli/releases/tag/v11.15.0"
    source_tier: "tier1_official_primary"
    version_scope: "11.15.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact current dyno types, prices, and feature availability change over time; check official Heroku pricing and Dev Center docs before budgeting."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["REST", "CLI (heroku)", "Git deploy", "Container Registry"]
  auth_methods: ["api_token", "oauth2"]
  regions_summary: "Regions in North America and Europe for common dynos; exact current list belongs on official Heroku docs"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Application code and Procfile/container images are portable; config vars, add-ons, pipelines, and dyno wiring need re-creation"
---

# Heroku

## Overview
Heroku is the long-running proprietary PaaS from Salesforce: you deploy source code (Git) or container images
(Container Registry/stack), declare processes in a Procfile or image entrypoint, and Heroku builds and runs them on
dynos with routing, TLS, logging, config vars, and a large add-on ecosystem (Postgres, Redis, and more). It optimises
developer experience for web apps and workers over infrastructure control.

## When to use
- You want a hands-off PaaS for web apps/workers: push source (or container images), set config vars, and let Heroku build, run, and scale dynos with add-ons.

## When to avoid
- You need raw VMs/GPUs, custom kernels/networking, or full control of the runtime/container stack that cloud VMs or Kubernetes give you.

## Installation and setup
Install/log in to the Heroku CLI, create an app, and deploy by pushing to the heroku remote:

```bash
heroku login
heroku create my-app
git push heroku main
heroku open
```

## Configuration and usage
A Procfile declares dyno process types; secrets and per-environment config live in config vars, never in the repo:

```text
web: npm start
worker: npm run worker
# heroku config:set NODE_ENV=production  (secrets via dashboard/CLI/CI)
```

## Limitations and trade-offs
- Dyno model and buildpack/container constraints shape filesystem persistence, networking, and process behaviour versus VMs/Kubernetes.
- Costs scale per process-hour and add-on tier; always-on HA topologies can surprise versus raw IaaS pricing.

## Security and trust
- Config vars are production secrets: scope CLI/API keys per app/CI job and rotate them; never commit .env values.
- Review collaborators, add-on permissions, and pipeline promotions; anyone who can deploy can run code with app secrets.

## Version notes
- The hosted PaaS is `unversioned` here and rolls continuously; heroku CLI releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Heroku site describes its PaaS, dynos, add-ons, and pricing; specific current prices are not pinned in this entry. | heroku.com | 2026-12-11 |
| `ev-002` | Official Heroku Dev Center documentation covers builds, dynos, config vars, container deploys, pipelines, add-ons, and the CLI. | devcenter.heroku.com | 2026-12-11 |

**Unknowns:** Exact current dyno types, prices, and feature availability change over time; check official Heroku pricing and Dev Center docs before budgeting.
