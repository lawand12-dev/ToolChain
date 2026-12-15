---
schema_version: "2.0.0"
id: "tech:hetzner"
record_revision: 2
kind: "cloud_service"
name: "Hetzner Cloud"
aliases: ["Hetzner"]
summary: "European IaaS cloud providing virtual servers, load balancers, storage, and networking through the hcloud CLI, API, and console at fixed prices."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "api-first", "cli-first"]
maintainer:
  name: "Hetzner Online GmbH"
  type: "company"
  url: "https://www.hetzner.com"
external_ids:
  github_repo: "hetznercloud/cli"
links:
  official_site: "https://www.hetzner.com/cloud"
  documentation: "https://docs.hetzner.cloud/"
  repository: "https://github.com/hetznercloud/cli"
  changelog: "https://github.com/hetznercloud/cli/releases"
  pricing: "https://www.hetzner.com/pricing/"
  security_advisories: null
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary cloud billed per resource and hour/month; current server and add-on prices belong on official Hetzner pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Cost-Optimized
      price_usd_month: null
      summary: Shared resources; extremely cost-effective, low CPU usage, medium-traffic applications. Starting from max/mo. €5.99 per month, excl. VAT.
    - name: Regular Performance
      price_usd_month: null
      summary: Shared resources; inexpensive due to shared resources, low to medium CPU usage, medium-traffic applications. Starting from max/mo. €5.49 per month, excl. VAT.
    - name: General Purpose
      price_usd_month: null
      summary: Dedicated resources and vCPUs; optimized for business applications, constantly high CPU usage, high-traffic applications. Starting from max/mo. €36.99 per month, excl. VAT.
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted cloud rolls continuously; the hcloud CLI client is open source, but the cloud service license is recorded as unknown."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: 1.72.1
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "You want inexpensive European VMs, private networking, and load balancers managed by API or Terraform without a hyperscaler feature sprawl."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need managed Kubernetes, serverless, or a broad catalogue of managed databases and AI services under one cloud account."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Simple, predictable IaaS pricing and API, traded against a narrower managed-service catalogue than AWS, GCP, or Azure."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The hcloud Terraform provider manages servers, networks, firewalls, and volumes through the same Hetzner Cloud API."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Cloud servers are plain Linux VMs, commonly running Docker/PaaS installs such as Coolify or Dokku."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:digitalocean"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Hetzner Cloud and DigitalOcean are both cloud providers offering virtual servers for hosting applications."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "outbound_network"]
  trust_notes: "Hetzner API tokens can create and delete infrastructure: create per-project tokens, restrict them in CI, and protect SSH keys and firewall rules in code review."
evidence:
  - id: "ev-001"
    claim: "Official Hetzner site describes Hetzner Cloud servers and pricing; specific current prices are not pinned in this entry."
    source_url: "https://www.hetzner.com/cloud"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Hetzner Cloud documentation covers the API, hcloud CLI, servers, networks, firewalls, load balancers, and volumes."
    source_url: "https://docs.hetzner.cloud/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official hetznercloud/cli LICENSE file states the MIT License terms for the hcloud CLI."
    source_url: "https://raw.githubusercontent.com/hetznercloud/cli/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official hetznercloud/cli release v1.72.1 confirms latest stable version 1.72.1."
    source_url: "https://github.com/hetznercloud/cli/releases/tag/v1.72.1"
    source_tier: "tier1_official_primary"
    version_scope: "1.72.1"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:hetzner: pricing.tiers (source: https://www.hetzner.com/news/new-cloud-plans/).'
    source_url: https://www.hetzner.com/news/new-cloud-plans/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current prices, server types, and location list change over time; check official Hetzner pricing and docs before budgeting."
  - "Latest hcloud CLI release number is not pinned in this partially verified entry."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST", "CLI (hcloud)"]
  auth_methods: ["api_token"]
  regions_summary: "European and US locations; exact current list belongs on official Hetzner docs"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Standard Linux VMs and images are portable; firewalls, private networks, and load balancer wiring need re-provisioning"
---

# Hetzner Cloud

## Overview
Hetzner Cloud is a proprietary IaaS offering from Hetzner Online: virtual servers, private networks, firewalls, load balancers, volumes, and primary IPs in European and US locations. Everything is manageable through the hcloud CLI, a REST API, Terraform, and the web console, at a noticeably simpler price model than the hyperscalers.

## When to use
- You want inexpensive European VMs, private networking, and load balancers managed by API or Terraform without a hyperscaler feature sprawl.

## When to avoid
- You need managed Kubernetes, serverless, or a broad catalogue of managed databases and AI services under one cloud account.

## Installation and setup
Create an API token in the Hetzner Console, store it only in your secret manager, then select it as the active `hcloud` context.

```bash
hcloud context create prod
hcloud server list
hcloud server create --name web-1 --type cx22 --image debian-12 --ssh-key my-key
```

## Configuration and usage
Keep servers behind the cloud firewall and a private network; public SSH should be key-only:

```bash
hcloud firewall create --name web --rule builtin:allow-ssh
hcloud network create --name prod --iprange 10.0.0.0/16
hcloud server attach-to-network web-1 prod
```

## Limitations and trade-offs
- No managed Kubernetes, serverless functions, or broad managed-database catalogue: you operate more of the stack yourself.
- Region and server-type availability varies; committed capacity needs checking against the live catalogue.

## Security and trust
- Treat API tokens as infrastructure-root credentials: scope per project, rotate them, and never commit them to Git.
- Apply firewalls by default and audit exposed ports; a fresh VM is internet-scanned within minutes.

## Version notes
- The hosted cloud is `unversioned` here and rolls continuously; hcloud CLI releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Hetzner site describes Hetzner Cloud servers and pricing; specific current prices are not pinned in this entry. | hetzner.com | 2026-12-11 |
| `ev-002` | Official Hetzner Cloud documentation covers the API, hcloud CLI, servers, networks, firewalls, load balancers, and volumes. | docs.hetzner.cloud | 2026-12-11 |

**Unknowns:** Exact current prices, server types, and location list change over time; check official Hetzner pricing and docs before budgeting.
Latest hcloud CLI release number is not pinned in this partially verified entry.
