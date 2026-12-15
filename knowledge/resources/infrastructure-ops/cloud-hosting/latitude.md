---
schema_version: "2.0.0"
id: "tech:latitude"
record_revision: 2
kind: "cloud_service"
name: "Latitude.sh"
aliases: []
summary: "Bare-metal, GPU, and cloud server IaaS from Latitude.sh provisioning dedicated single-tenant capacity on demand across global locations, managed through a REST API, Terraform/Pulumi providers, and console."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "api-first", "cli-first"]
maintainer:
  name: "Latitude.sh"
  type: "company"
  url: "https://www.latitude.sh"
links:
  official_site: "https://www.latitude.sh"
  documentation: "https://docs.latitude.sh/"
  repository: null
  changelog: null
  pricing: "https://www.latitude.sh/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary cloud billed hourly/monthly by server plan, location, and add-ons; current prices belong on official Latitude.sh pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: g4.b300.large
      price_usd_month: null
      summary: Metal GPU server; hourly or monthly, with listed starting rates of $64/hour and $46,720/month; 8 NVIDIA HGX B300 GPUs, 2,304 GB VRAM, 2 x 960 GB and 4 x 7.6 TB NVME storage.
    - name: g4.rtx6kpro.large
      price_usd_month: null
      summary: Metal GPU server; hourly or monthly, with listed starting rates of $24/hour and $17,520/month; 8 NVIDIA RTX PRO 6000 GPUs, 768 GB VRAM, 4 x 3.8 TB NVME storage.
    - name: g3.h100.small
      price_usd_month: null
      summary: Metal GPU server; hourly or monthly, with listed starting rates of $1.68/hour and $1,230/month; 1 NVIDIA H100 80GB GPU, 80 GB VRAM, 2 x 3.8 TB NVME storage.
    - name: rs4.metal.xlarge
      price_usd_month: null
      summary: Metal server; hourly or monthly, with listed starting rates of $5.44/hour and $3,971/month; 64 CPU cores, 1,536 GB RAM, 2 x 480 GB and 4 x 8 TB NVME storage.
    - name: m4.metal.xlarge
      price_usd_month: null
      summary: Metal server; hourly or monthly, with listed starting rates of $4.76/hour and $3,475/month; 48 CPU cores, 768 GB RAM, 2 x 480 GB and 2 x 3.8 TB NVME storage.
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted IaaS rolls continuously; API and infrastructure-provider clients release independently and are not pinned."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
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
    - statement: "You need dedicated bare-metal or GPU servers provisioned on demand in a chosen location, without hypervisor neighbours, managed through an API or IaC provider."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You want a broad PaaS/serverless application platform, managed databases, or per-second elastic virtual machines instead of whole servers."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Dedicated hardware performance and direct host control, traded against whole-server minimums and location/plan availability by region."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Latitude.sh servers, projects, and networking can be provisioned through Terraform/Pulumi provider bindings to its API."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:equinix-metal"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Bare-metal IaaS alternative to Equinix Metal for teams comparing metro footprint, plans, and API/IaC tooling."
    status: "verified"
    evidence_ids: ["ev-001", "ev-002"]
  - target_id: "tech:hetzner"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both provide dedicated and cloud servers billed hourly; Latitude focuses on bare-metal provisioning through its API."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "ssh_keys", "outbound_network"]
  trust_notes: "API tokens can provision and delete physical servers: scope one token per project/team, keep SSH keys and server changes in reviewed IaC, and protect tokens like cloud root credentials."
evidence:
  - id: "ev-001"
    claim: "Official Latitude.sh site and pricing describe bare-metal, GPU, and cloud servers billed hourly/monthly; specific current prices are not pinned in this entry."
    source_url: "https://www.latitude.sh/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Latitude.sh documentation covers the API, server provisioning, locations/plans, and infrastructure-as-code provider workflows."
    source_url: "https://docs.latitude.sh/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Latitude.sh pricing page describes hourly and monthly pricing for its bare-metal and GPU servers."
    source_url: "https://www.latitude.sh/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact server/GPU plans, location availability, and current prices change over time; check official Latitude.sh pricing and docs before budgeting."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST", "Terraform provider", "Pulumi provider"]
  auth_methods: ["api_token"]
  regions_summary: "Global locations across the Americas, Europe, and Asia-Pacific; exact current list belongs on official Latitude.sh docs"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Standard OS images and your data are portable; location networking, reserved IPs, and plan-specific wiring need re-provisioning"
---

# Latitude.sh

## Overview
Latitude.sh is a proprietary cloud computing platform centred on bare-metal and GPU servers, plus newer virtualised/cloud capacity, provisioned on demand in chosen locations and managed through a REST API, console, and Terraform/Pulumi providers. Dedicated single-tenant hardware suits performance-sensitive, GPU, storage, or compliance-bound workloads that virtualised shared clouds do not fit well.

## When to use
- You need dedicated bare-metal or GPU servers provisioned on demand in a chosen location, without hypervisor neighbours, managed through an API or IaC provider.

## When to avoid
- You want a broad PaaS/serverless application platform, managed databases, or per-second elastic virtual machines instead of whole servers.

## Installation and setup
Create an account/project and a scoped API token in the console, store the token only in your secret manager, then manage servers through the API or an IaC provider per official docs:

```bash
export LATITUDE_API_TOKEN="…" # from secret storage, never committed
# Verify access with the provider/API client your team uses; see official docs for current endpoints.
```

## Configuration and usage
Declare servers in Terraform (or Pulumi) so location, plan, OS image, and SSH keys are reviewed in Git rather than clicked in a console:

```hcl
terraform {
  required_providers {
    latitude = { source = "latitudesh/latitude" } # verify current provider coordinates in official docs
  }
}
```

## Limitations and trade-offs
- Whole-server (or fixed-plan) granularity means small bursty workloads pay for idle capacity that elastic virtual machines would pack away.
- Plan and location availability vary by region; GPU and high-memory capacity needs checking against the live catalogue before committing.

## Security and trust
- Treat API tokens as infrastructure-root credentials: one token per project/automation, rotated, never committed to Git.
- Apply host firewalls and key-only SSH from first boot; a dedicated server has no cloud security group in front of it by default.

## Version notes
- The hosted service is `unversioned` here and rolls continuously; API/IaC provider releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Latitude.sh site and pricing describe bare-metal, GPU, and cloud servers billed hourly/monthly; specific current prices are not pinned in this entry. | latitude.sh | 2026-12-11 |
| `ev-002` | Official Latitude.sh documentation covers the API, server provisioning, locations/plans, and infrastructure-as-code provider workflows. | docs.latitude.sh | 2026-12-11 |

**Unknowns:** Exact server/GPU plans, location availability, and current prices change over time; check official Latitude.sh pricing and docs before budgeting.
