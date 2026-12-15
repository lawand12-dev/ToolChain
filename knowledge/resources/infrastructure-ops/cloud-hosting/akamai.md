---
schema_version: "2.0.0"
id: "tech:akamai"
record_revision: 2
kind: "cloud_service"
name: "Akamai Cloud"
aliases: []
summary: "Akamai's distributed cloud combining edge delivery and security with Linode-based IaaS compute, Kubernetes, object/block storage, and networking managed through APIs, CLI, and Terraform."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "api-first", "cli-first", "containers", "kubernetes"]
maintainer:
  name: "Akamai Technologies"
  type: "company"
  url: "https://www.akamai.com"
links:
  official_site: "https://www.akamai.com/"
  documentation: "https://techdocs.akamai.com/"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary cloud billed by compute/storage/network usage and edge/security products; current prices belong on official Akamai pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Hourly/monthly per-instance compute pricing (page example: 1 GB VM $0.0075/hr); egress overage US$0.005 per GB; plan prices vary by instance size.'
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted cloud/edge services roll continuously under Akamai Cloud branding; client libraries release independently and are not pinned."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{major: "0", status: "current", released_at: null}]
fit:
  use_when:
    - statement: "You already use Akamai edge/security/CDN and want consolidated cloud compute (Linode VMs/Kubernetes/storage) under one provider, API, and contract."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need only simple cheap VMs (see the Linode record), a hyperscaler-native managed catalogue, or self-hosted cloud software you operate."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "One edge-plus-cloud platform with global delivery, traded against Akamai pricing complexity and a narrower native managed-service catalogue than AWS/GCP/Azure."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:linode"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Linode VMs, LKE Kubernetes, and storage form the IaaS layer of Akamai Cloud and are managed through the same APIs/Terraform providers."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:digitalocean"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "VM-first cloud alternative to DigitalOcean for teams comparing region footprint, plans, and edge/CDN integration."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:vercel"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both host applications in the cloud and at the edge; Akamai pairs Linode-based compute with CDN and security while Vercel centres on frontend deployment and serverless functions."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "oauth2", "outbound_network"]
  trust_notes: "Akamai Cloud/Linode API tokens can create and delete infrastructure across compute, DNS, and edge config: scope tokens per team/product, keep them out of Git, and review property/DNS changes like code."
evidence:
  - id: "ev-001"
    claim: "Official Akamai site presents Akamai Cloud combining cloud computing (Linode-based VMs/Kubernetes/storage) with edge delivery and security; specific current pricing is not pinned here."
    source_url: "https://www.akamai.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Akamai TechDocs cover Cloud Manager/API/CLI workflows, compute, Kubernetes, networking, DNS, and edge product configuration."
    source_url: "https://techdocs.akamai.com/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Akamai TechDocs cover Akamai cloud computing, Kubernetes, networking, DNS, and edge product configuration."
    source_url: "https://techdocs.akamai.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:akamai: pricing.tiers (source: https://www.akamai.com/cloud/pricing).'
    source_url: https://www.akamai.com/cloud/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current Akamai Cloud plans, edge-product pricing, and billing boundaries between Linode and Akamai contracts are not pinned here; check official Akamai/Linode pricing before budgeting."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST", "CLI", "Terraform provider", "web console"]
  auth_methods: ["api_token", "oauth2", "sso"]
  regions_summary: "Cloud regions combined with a global edge network; exact current region list belongs on official Akamai/Linode docs"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Standard Linux VMs/images and data are portable; edge properties, DNS, firewall, and Akamai-specific wiring need re-provisioning elsewhere"
---

# Akamai Cloud

## Overview
Akamai Cloud is Akamai Technologies' cloud platform: the Linode IaaS estate (VMs, LKE managed Kubernetes, object/block storage, networking, databases) now sold alongside Akamai's edge delivery, DNS, API security, and WAF products. It suits organisations that want cloud compute consolidated with a global edge/security provider under one contract and API surface, rather than bolting CDN/security onto a separate cloud.

## When to use
- You already use Akamai edge/security/CDN and want consolidated cloud compute (Linode VMs/Kubernetes/storage) under one provider, API, and contract.

## When to avoid
- You need only simple cheap VMs (see the Linode record), a hyperscaler-native managed catalogue, or self-hosted cloud software you operate.

## Installation and setup
Create an Akamai Cloud/Linode account and a scoped API token (store only in secret storage), then manage infrastructure through Cloud Manager, APIs, or Terraform per official docs:

```bash
export LINODE_TOKEN="…" # from secret storage, never committed; verify current token scopes in official docs
# linode-cli / Terraform provider per official Akamai/Linode documentation
```

## Configuration and usage
Keep compute in Terraform and edge/DNS properties under the same review discipline; a CDN property change is a production change:

```
resource "linode_instance" "web" {
  label  = "web-1"        # example shape only; verify provider schema in official docs
  region = "<region>"
  type   = "<plan-type>"
  image  = "linode/ubuntu24.04"
}
```

## Limitations and trade-offs
- Two billing/catalogue worlds (Linode IaaS vs Akamai edge/security products) can complicate cost attribution and contracts.
- Managed-service breadth trails AWS/GCP/Azure: databases, queues, and higher-level services may mean running software on your VMs.

## Security and trust
- Treat API tokens and Akamai property/DNS edit rights as infrastructure-root: separate compute, DNS, and edge permissions per team.
- Review CDN/WAF/DNS changes in Git/PR where possible; a single property misconfiguration can expose or blackhole production traffic globally.

## Version notes
- The hosted services are `unversioned` here and roll continuously; CLI/Terraform-provider releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Akamai site presents Akamai Cloud combining cloud computing (Linode-based VMs/Kubernetes/storage) with edge delivery and security; specific current pricing is not pinned here. | www.akamai.com | 2026-12-11 |
| `ev-002` | Official Akamai TechDocs cover Cloud Manager/API/CLI workflows, compute, Kubernetes, networking, DNS, and edge product configuration. | techdocs.akamai.com | 2026-12-11 |

**Unknowns:** Exact current Akamai Cloud plans, edge-product pricing, and billing boundaries between Linode and Akamai contracts are not pinned here; check official Akamai/Linode pricing before budgeting.
