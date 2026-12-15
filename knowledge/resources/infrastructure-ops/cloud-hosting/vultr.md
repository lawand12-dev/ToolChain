---
schema_version: "2.0.0"
id: "tech:vultr"
record_revision: 2
kind: "cloud_service"
name: "Vultr"
aliases: []
summary: "Independent IaaS cloud providing cloud compute VMs, bare metal, Kubernetes, object storage, and networking through a REST API, CLI, and console."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "api-first", "cli-first"]
maintainer:
  name: "Vultr Holdings"
  type: "company"
  url: "https://www.vultr.com"
links:
  official_site: "https://www.vultr.com/"
  documentation: "https://docs.vultr.com/"
  repository: null
  changelog: null
  pricing: "https://www.vultr.com/pricing/"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary cloud billed per instance plan, storage, and add-ons; current prices belong on official Vultr pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: Compute VMs starting at $2.50/mo with predictable monthly pricing; GPU on-demand billed hourly starting at $0.471/GPU/hr; bare metal starting at $120/mo.
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted cloud rolls continuously; API and client tooling releases roll independently and are not pinned."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You want inexpensive global VMs, bare metal, or Kubernetes managed by API or Terraform from an independent cloud provider."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a hyperscaler managed-service catalogue, IAM ecosystem, or data-residency commitments only AWS, GCP, or Azure offer."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Simple VM/bare-metal pricing and broad region list, traded against a narrower managed-service catalogue and smaller ecosystem."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The Vultr Terraform provider manages instances, networks, firewalls, and Kubernetes clusters through the Vultr API."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Vultr cloud compute instances are standard Linux VMs, commonly run as Docker hosts or Kubernetes nodes."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Vultr Kubernetes Engine provisions managed Kubernetes clusters on Vultr cloud compute."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_key", "outbound_network"]
  trust_notes: "Vultr API keys can create and delete infrastructure: scope keys per team, inject them from CI secrets only, and audit instance/firewall changes."
evidence:
  - id: "ev-001"
    claim: "Official Vultr site describes its cloud compute, bare metal, and pricing; specific current prices are not pinned in this entry."
    source_url: "https://www.vultr.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Vultr documentation covers the API, cloud compute instances, Kubernetes, networking, storage, and firewalls."
    source_url: "https://docs.vultr.com/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Vultr documentation describes cloud compute products including virtual instances and bare metal servers."
    source_url: "https://docs.vultr.com/products/compute"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current prices, instance plans, GPU/bare-metal availability, and region list change over time; check official Vultr docs before budgeting."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST", "CLI"]
  auth_methods: ["api_key", "oauth2"]
  regions_summary: "Global cloud regions on multiple continents; exact current list belongs on official Vultr docs"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Standard Linux VMs and images are portable; VPCs, firewalls, load balancers, and Kubernetes wiring need re-provisioning elsewhere"
---

# Vultr

## Overview
Vultr is a proprietary, independent IaaS cloud: cloud compute VMs, bare-metal servers, managed Kubernetes (VKE), block/object storage, load balancers, and private networking across a long region list. Resources are managed through a REST API, CLI tooling, Terraform, and the web console at a simpler price model than the hyperscalers.

## When to use
- You want inexpensive global VMs, bare metal, or Kubernetes managed by API or Terraform from an independent cloud provider.

## When to avoid
- You need a hyperscaler managed-service catalogue, IAM ecosystem, or data-residency commitments only AWS, GCP, or Azure offer.

## Installation and setup
Create an API key in the Vultr console, keep it in your secret manager, and verify API access before scripting:

```bash
curl -s https://api.vultr.com/v2/instances \
  -H "Authorization: Bearer $VULTR_API_KEY" | head -c 400
```

## Configuration and usage
Provision fleets declaratively with the Vultr Terraform provider (`vultr_instance`, `vultr_firewall_rule`), with firewall rules reviewed in Git:

```hcl
resource "vultr_instance" "web" {
  plan              = "vc2-1c-1gb"
  region            = "ewr"
  os_id             = 1743 # Debian 12 image ID; confirm against the live image list
  label             = "web-1"
  enable_ipv6       = true
}
```

## Limitations and trade-offs
- Managed-service breadth trails the hyperscalers: databases, IAM, and observability are thinner or self-operated.
- Region/plan availability varies by product; GPU and bare-metal capacity needs checking against the live catalogue.

## Security and trust
- Treat API keys as infrastructure-root credentials: scope per team, rotate them, and never commit them to Git.
- Default-deny firewalls and key-only SSH on every public instance; snapshots and backups contain production data.

## Version notes
- The hosted cloud is `unversioned` here and rolls continuously; specific live plan and image numbers are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Vultr site describes its cloud compute, bare metal, and pricing; specific current prices are not pinned in this entry. | vultr.com | 2026-12-11 |
| `ev-002` | Official Vultr documentation covers the API, cloud compute instances, Kubernetes, networking, storage, and firewalls. | docs.vultr.com | 2026-12-11 |

**Unknowns:** Exact current prices, instance plans, GPU/bare-metal availability, and region list change over time; check official Vultr docs before budgeting.
