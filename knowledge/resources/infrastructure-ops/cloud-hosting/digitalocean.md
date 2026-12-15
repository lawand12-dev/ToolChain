---
schema_version: "2.0.0"
id: "tech:digitalocean"
record_revision: 3
kind: "cloud_service"
name: "DigitalOcean"
aliases: []
summary: "Developer cloud IaaS and managed services centred on Droplet virtual machines, with managed Kubernetes (DOKS), databases, storage, networking, and app platform managed through API, CLI, and console."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "api-first", "cli-first", "kubernetes", "containers", "free-tier"]
maintainer:
  name: "DigitalOcean"
  type: "company"
  url: "https://www.digitalocean.com"
links:
  official_site: "https://www.digitalocean.com"
  documentation: "https://docs.digitalocean.com/"
  repository: null
  changelog: null
  pricing: "https://www.digitalocean.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Usage-based cloud pricing by product; starting monthly prices for Droplets, Spaces, Volumes, Kubernetes and Managed Databases verified on the official pricing page."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: "Droplets"
      price_usd_month: 4
      summary: "Starting at $4/month per Droplet."
    - name: "Spaces"
      price_usd_month: 5
      summary: "Starting at $5/month for object storage."
    - name: "Volumes"
      price_usd_month: 10
      summary: "Starting at $10/month for block storage."
    - name: "Kubernetes"
      price_usd_month: 12
      summary: "Starting at $12/month; free control plane."
    - name: "Managed Databases"
      price_usd_month: 15
      summary: "Starting at $15/month per managed database."
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted cloud rolls continuously; doctl CLI, API clients, and Terraform provider release independently and are not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "You want simple Droplet VMs or managed Kubernetes/databases for a web app or startup workload, provisioned predictably through API, doctl, or Terraform."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need hyperscaler breadth (hundreds of managed services), particular compliance/region offerings, or committed-use pricing of AWS/Azure scale."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Simple, predictable VM/Kubernetes pricing and docs, traded against a narrower managed-service catalogue and region/service availability than the hyperscalers."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Droplets, DOKS clusters, databases, and networking can be provisioned through the official DigitalOcean Terraform provider."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:vultr"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Developer-cloud VM alternative to Vultr for teams comparing Droplet plans, regions, managed Kubernetes/databases, and API tooling."
    status: "verified"
    evidence_ids: ["ev-001", "ev-002"]
  - target_id: "tech:linode"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Linode is another hourly-billed cloud VPS provider competing with DigitalOcean Droplets."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "ssh_keys", "outbound_network"]
  trust_notes: "API tokens can provision and delete Droplets/clusters: scope one token per project/team, use Spaces/bucket keys separately, and keep changes in reviewed IaC."
evidence:
  - id: "ev-001"
    claim: "Official DigitalOcean site and pricing describe Droplets and managed services billed hourly/monthly; specific current prices are not pinned in this entry."
    source_url: "https://www.digitalocean.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official DigitalOcean documentation covers Droplets, DOKS managed Kubernetes, managed databases, Spaces, networking, API, doctl CLI, and Terraform workflows."
    source_url: "https://docs.digitalocean.com/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official DigitalOcean pricing page describes hourly and monthly billing for Droplets and managed cloud services sold under proprietary terms."
    source_url: "https://www.digitalocean.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact Droplet/GPU plans, region and service availability, and current prices change over time; check official DigitalOcean pricing and docs before budgeting."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST", "Terraform provider", "CLI (doctl)", "web console"]
  auth_methods: ["api_token", "oauth2", "ssh_keys"]
  regions_summary: "Global regions across the Americas, Europe, and Asia-Pacific; exact current list belongs on official DigitalOcean docs"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Promotional/new-account credits may apply; exact current terms are not pinned here"
  data_portability: "Standard VM images and data are portable; managed databases, Spaces, load balancers, and networking wiring need re-provisioning elsewhere"
---

# DigitalOcean

## Overview
DigitalOcean is a proprietary developer cloud built around Droplet virtual machines, plus managed Kubernetes (DOKS), managed databases, Spaces object storage, networking, GPU Droplets, and an App Platform. Resources are managed through a console, REST API, the `doctl` CLI, and Terraform/other IaC providers, aimed at startups and small teams wanting predictable VM-centric infrastructure.

## When to use
- You want simple Droplet VMs or managed Kubernetes/databases for a web app or startup workload, provisioned predictably through API, doctl, or Terraform.

## When to avoid
- You need hyperscaler breadth (hundreds of managed services), particular compliance/region offerings, or committed-use pricing of AWS/Azure scale.

## Installation and setup
Create an account/team and a scoped API token (store it only in your secret manager), install `doctl`, then verify access per official docs:

```bash
export DIGITALOCEAN_ACCESS_TOKEN="…" # from secret storage, never committed
doctl auth init --access-token "$DIGITALOCEAN_ACCESS_TOKEN"
doctl account get
```

## Configuration and usage
Provision a Droplet reproducibly with Terraform (or doctl) instead of clicking in the console; pin size/region/image in Git:

```hcl
resource "digitalocean_droplet" "web" {
  image  = "ubuntu-24-04-x64" # verify current image slug in official docs
  name   = "web-1"
  region = "ams3"
  size   = "s-2vcpu-4gb"
}
```

## Limitations and trade-offs
- The managed-service catalogue is far narrower than AWS/GCP/Azure; specialised services (queues, ML, analytics) may need self-running or a second vendor.
- Region and plan availability differ by location, and GPU/high-memory capacity needs checking against the live catalogue before committing.

## Security and trust
- Treat API tokens as cloud-root credentials: one token per project/automation, rotated, never committed, with separate keys for Spaces/app secrets.
- Apply cloud firewalls and key-only SSH from first boot, and restrict DOKS/Spaces access per app rather than sharing one broad token.

## Version notes
- The hosted cloud is `unversioned` here and rolls continuously; `doctl`, API clients, and the Terraform provider release independently and are not pinned.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official DigitalOcean site and pricing describe Droplets and managed services billed hourly/monthly; specific current prices are not pinned in this entry. | digitalocean.com | 2026-12-11 |
| `ev-002` | Official DigitalOcean documentation covers Droplets, DOKS managed Kubernetes, managed databases, Spaces, networking, API, doctl CLI, and Terraform workflows. | docs.digitalocean.com | 2026-12-11 |

**Unknowns:** Exact Droplet/GPU plans, region and service availability, and current prices change over time; check official DigitalOcean pricing and docs before budgeting.
