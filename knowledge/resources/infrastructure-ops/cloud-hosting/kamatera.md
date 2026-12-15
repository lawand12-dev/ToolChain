---
schema_version: "2.0.0"
id: "tech:kamatera"
record_revision: 2
kind: "cloud_service"
name: "Kamatera"
aliases: []
summary: "Cloud IaaS offering elastic virtual servers, networking, storage, and managed Kubernetes provisioned on demand across global data centres and managed through console, REST API, and Terraform provider."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "api-first", "cli-first", "containers", "kubernetes"]
maintainer:
  name: "Kamatera"
  type: "company"
  url: "https://www.kamatera.com"
links:
  official_site: "https://www.kamatera.com"
  documentation: "https://docs.kamatera.com/"
  repository: null
  changelog: null
  pricing: "https://www.kamatera.com/pricing/"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary cloud billed by server type, size, location, and runtime; current prices belong on official Kamatera pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Basic
      price_usd_month: 4
      summary: $4/month; 1 vCPU (2667 MHz), Type A – Availability, 1 GB RAM, 20 GB NVMe SSD storage, 5 TB internet traffic.
    - name: Standard
      price_usd_month: 25
      summary: $25/month; 2 vCPU, Type B – General Purpose, 2 GB RAM, 20 GB NVMe SSD storage, 5 TB internet traffic.
    - name: Pro
      price_usd_month: 39
      summary: $39/month; 2 vCPU, Type B – General Purpose, 4 GB RAM, 20 GB NVMe SSD storage, 5 TB internet traffic.
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted IaaS rolls continuously; API and Terraform provider clients release independently and are not pinned here."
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
    - statement: "You need elastic cloud servers in a chosen region with console/API/Terraform provisioning and optional managed Kubernetes, without adopting a hyperscaler service catalogue."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a broad PaaS/serverless application platform, native managed databases, or bare-metal single-tenant hardware."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Straightforward IaaS VMs and global locations, traded against a smaller managed-service ecosystem and region/plan availability varying by site."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Kamatera servers and networking can be provisioned through the official Terraform provider binding to its API."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:hetzner"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Elastic VM IaaS alternative to Hetzner Cloud for teams comparing region footprint, plans, and API/IaC tooling."
    status: "verified"
    evidence_ids: ["ev-001", "ev-002"]
  - target_id: "tech:linode"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are IaaS cloud providers offering elastic Linux VMs billed hourly or monthly."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "ssh_keys", "outbound_network"]
  trust_notes: "API credentials can create and delete servers: scope one credential per project/team, keep SSH keys and server changes in reviewed IaC, and protect tokens like cloud root credentials."
evidence:
  - id: "ev-001"
    claim: "Official Kamatera site and pricing describe cloud servers billed by configuration and runtime; specific current prices are not pinned in this entry."
    source_url: "https://www.kamatera.com/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Kamatera documentation covers cloud servers, networking, storage, managed Kubernetes, its API, and Terraform provider workflows."
    source_url: "https://docs.kamatera.com/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Kamatera pricing page describes hourly and monthly billing for its cloud servers."
    source_url: "https://www.kamatera.com/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact server types, region availability, and current prices change over time; check official Kamatera pricing and docs before budgeting."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST", "Terraform provider", "web console"]
  auth_methods: ["api_token", "ssh_keys"]
  regions_summary: "Global data centres across the Americas, Europe, and Asia-Pacific; exact current list belongs on official Kamatera docs"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Standard OS images and your data are portable; cloud networking, reserved IPs, and platform-specific wiring need re-provisioning"
---

# Kamatera

## Overview
Kamatera is a proprietary cloud IaaS provider offering elastic virtual servers (general-purpose, burstable, dedicated and GPU types), block storage, networking, firewalls/load balancing, and managed Kubernetes, provisioned in chosen locations and managed through a console, REST API, and Terraform provider. It targets teams wanting conventional VM infrastructure without a hyperscaler's sprawling catalogue.

## When to use
- You need elastic cloud servers in a chosen region with console/API/Terraform provisioning and optional managed Kubernetes, without adopting a hyperscaler service catalogue.

## When to avoid
- You need a broad PaaS/serverless application platform, native managed databases, or bare-metal single-tenant hardware.

## Installation and setup
Create an account/project and a scoped API credential in the console, store it only in your secret manager, then manage servers through the API or Terraform provider per official docs:

```bash
export KAMATERA_API_CLIENT_ID="…" # from secret storage, never committed
export KAMATERA_API_SECRET="…"    # verify current credential names in official docs
```

## Configuration and usage
Declare servers in Terraform so size, region, image, and SSH keys are reviewed in Git rather than clicked in a console:

```hcl
terraform {
  required_providers {
    kamatera = { source = "MTNathan/kamatera" } # verify current provider coordinates in official docs
  }
}
```

## Limitations and trade-offs
- A smaller managed-service ecosystem than AWS/GCP/Azure: databases, queues, and higher-level services may mean running software on your VMs.
- Plan and region availability vary by data centre; capacity and pricing for larger/GPU types need checking against the live catalogue.

## Security and trust
- Treat API credentials as infrastructure-root: one credential per project/automation, rotated, never committed to Git.
- Apply host firewalls and key-only SSH from first boot; do not rely on console defaults as your network policy.

## Version notes
- The hosted service is `unversioned` here and rolls continuously; API/Terraform provider releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Kamatera site and pricing describe cloud servers billed by configuration and runtime; specific current prices are not pinned in this entry. | kamatera.com | 2026-12-11 |
| `ev-002` | Official Kamatera documentation covers cloud servers, networking, storage, managed Kubernetes, its API, and Terraform provider workflows. | docs.kamatera.com | 2026-12-11 |

**Unknowns:** Exact server types, region availability, and current prices change over time; check official Kamatera pricing and docs before budgeting.
