---
schema_version: "2.0.0"
id: "tech:ovh"
record_revision: 2
kind: "cloud_service"
name: "OVHcloud"
aliases: ["OVH"]
summary: "European cloud from OVHcloud providing public and private cloud VMs, bare-metal and hosted servers, managed Kubernetes, storage, and networking through REST APIs and console."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "api-first"]
maintainer:
  name: "OVHcloud"
  type: "company"
  url: "https://www.ovhcloud.com"
links:
  official_site: "https://www.ovhcloud.com/"
  documentation: "https://docs.ovhcloud.com/"
  repository: null
  changelog: null
  pricing: "https://www.ovhcloud.com/en/pricing/"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary cloud billed per VM, server, storage, and add-on; current prices belong on official OVHcloud pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: Billed based on usage (hourly); e.g. General Purpose b2-7 /bin/bash.0879/hour (~1.19/month at 730h) and Block Storage Classic /bin/bash.000066/GB/hour (~/bin/bash.04818/GB/month).
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted cloud rolls continuously across public cloud, hosted private cloud, and bare-metal ranges; API clients release independently."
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
    - statement: "You want European public-cloud VMs or bare-metal/hosted servers with strong data-residency options, managed via API or Terraform."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a hyperscaler-scale global catalogue of managed AI, serverless, or analytics services with uniform worldwide regions."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "European sovereignty, price, and a VM-to-bare-metal range, traded against a more fragmented product/API surface than the hyperscalers."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The OVHcloud Terraform provider manages public-cloud instances, networks, and Kubernetes through OVHcloud APIs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "OVHcloud managed Kubernetes runs clusters on its public-cloud compute, managed via API/Terraform."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:aws"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both offer public-cloud infrastructure and managed services; OVHcloud is an alternative European cloud provider to AWS."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "outbound_network"]
  trust_notes: "OVHcloud API keys and manager accounts control servers and billing: use API keys scoped per service, enable 2FA on manager accounts, and review public-cloud security groups in review."
evidence:
  - id: "ev-001"
    claim: "Official OVHcloud site describes its public cloud, hosted private cloud, and bare-metal ranges and pricing; specific current prices are not pinned here."
    source_url: "https://www.ovhcloud.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official OVHcloud documentation covers public-cloud instances, networking, managed Kubernetes, storage, and API usage."
    source_url: "https://docs.ovhcloud.com/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official OVHcloud US pricing page lists public-cloud prices for its hosted cloud offerings."
    source_url: "https://us.ovhcloud.com/public-cloud/prices/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:ovh: pricing.tiers (source: https://us.ovhcloud.com/public-cloud/prices/).'
    source_url: https://us.ovhcloud.com/public-cloud/prices/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current prices, instance ranges, and region list change over time; check official OVHcloud pricing and docs before budgeting."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_key", "oauth2"]
  regions_summary: "Regions mainly in Europe and North America; exact current list belongs on official OVHcloud docs"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Standard Linux VMs and images are portable; private-cloud, managed-service, and networking wiring need re-provisioning"
---

# OVHcloud

## Overview
OVHcloud is a proprietary European cloud spanning public cloud (VMs, managed Kubernetes, storage, networking), hosted
private cloud (VMware-based), and a large bare-metal/hosted-server range. Products are managed through REST APIs,
Terraform providers, and the manager console. Its centre of gravity is infrastructure hosting and European data
residency rather than a hyperscaler-style managed-service catalogue.

## When to use
- You want European public-cloud VMs or bare-metal/hosted servers with strong data-residency options, managed via API or Terraform.

## When to avoid
- You need a hyperscaler-scale global catalogue of managed AI, serverless, or analytics services with uniform worldwide regions.

## Installation and setup
Create a scoped API key in the OVHcloud manager, store it only in your secret manager, then verify access against the
public-cloud API:

```bash
export OVH_APPLICATION_KEY=... OVH_APPLICATION_SECRET=... OVH_CONSUMER_KEY=...
ovhcloud instance list  # or via Terraform / API client
terraform plan
```

## Configuration and usage
Define public-cloud instances in Terraform with explicit region, flavour, image, and security group rules:

```hcl
resource "ovh_cloud_project_instance" "web" {
  service_name = var.project
  region     = "GRA11"
  flavor     = "b2-7"
  image      = "Ubuntu 24.04"
  name       = "web-1"
}
```

## Limitations and trade-offs
- Product, region, and API naming is fragmented across public cloud, hosted private cloud, and bare-metal ranges; verify each service's API before designing around it.
- Managed-service depth overall trails the hyperscalers, so databases, backups, and observability often remain self-operated.

## Security and trust
- Protect manager accounts with 2FA and use narrowly scoped API keys; a manager account can also change billing and renewals.
- Default public-cloud security groups deny inbound traffic: open only intended ports and audit exposed services regularly.

## Version notes
- The hosted cloud is `unversioned` here and rolls continuously across ranges; API clients and Terraform providers roll independently and are not pinned.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official OVHcloud site describes its public cloud, hosted private cloud, and bare-metal ranges and pricing; specific current prices are not pinned here. | ovhcloud.com | 2026-12-11 |
| `ev-002` | Official OVHcloud documentation covers public-cloud instances, networking, managed Kubernetes, storage, and API usage. | docs.ovhcloud.com | 2026-12-11 |

**Unknowns:** Exact current prices, instance ranges, and region list change over time; check official OVHcloud pricing and docs before budgeting.
