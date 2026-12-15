---
schema_version: "2.0.0"
id: "tech:tencent"
record_revision: 2
kind: "cloud_service"
name: "Tencent Cloud"
aliases: []
summary: "Tencent's global hyperscale cloud offering compute, Kubernetes, databases, storage, networking, CDN/edge, media, and AI services through consoles, APIs, SDKs, and Terraform."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "api-first", "cli-first", "kubernetes", "containers"]
maintainer:
  name: "Tencent Cloud"
  type: "company"
  url: "https://www.tencentcloud.com"
links:
  official_site: "https://www.tencentcloud.com/"
  documentation: "https://www.tencentcloud.com/document/product"
  repository: null
  changelog: null
  pricing: "https://www.tencentcloud.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary hyperscale cloud billed by product usage, region, and plan; current prices belong on official Tencent Cloud pricing/docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Pay-as-you-go per service (representative COS unit pricing quoted in USD): STANDARD storage 0.016 USD/GB/month, STANDARD_IA storage 0.018 USD/GB/month, STANDARD read/write requests 0.002 USD per 10k requests.'
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted cloud rolls continuously; SDKs/CLI/Terraform provider release independently and are not pinned here."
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
    - statement: "You need a hyperscale cloud with strong Asia-Pacific presence, broad managed services (TKE Kubernetes, databases, CDN/edge, media/AI), or Tencent-ecosystem integration."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a self-hosted/private cloud you operate (CloudStack/OpenStack), data-residency that forbids this provider/regions, or a single simple VM host."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Hyperscaler breadth and APAC/edge footprint, traded against multi-product pricing/identity complexity and provider-specific service wiring."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:alibaba"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "China-rooted hyperscale cloud alternative to Alibaba Cloud for teams comparing APAC regions, managed services, and pricing."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:aws"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Hyperscale cloud alternative to AWS for workloads anchored in APAC/Tencent services or needing Tencent edge/CDN footprint."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:azure"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Azure is Microsoft's hyperscale cloud while Tencent Cloud competes as a China-rooted global cloud provider."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_keys", "cam_credentials", "ssh_keys", "outbound_network"]
  trust_notes: "Tencent Cloud SecretId/SecretKey and CAM roles can create/delete infrastructure and spend money: use least-privilege CAM policies per project, short-lived credentials in CI, and never commit keys."
evidence:
  - id: "ev-001"
    claim: "Official Tencent Cloud site describes global cloud products including CVM, edge/CDN acceleration, security, and container services; specific current pricing is not pinned here."
    source_url: "https://www.tencentcloud.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Tencent Cloud documentation covers product APIs/SDKs, CVM/TKE, networking, databases, storage, and Terraform/CLI workflows."
    source_url: "https://www.tencentcloud.com/document/product"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Tencent Cloud pricing page describes pricing for its global cloud products and services."
    source_url: "https://www.tencentcloud.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:tencent: pricing.tiers (source: https://www.tencentcloud.com/document/product/436/40099?lang=en).'
    source_url: https://www.tencentcloud.com/document/product/436/40099?lang=en
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current prices, product availability by region, and compliance certifications change over time; check official Tencent Cloud pricing/docs and region lists before budgeting or migrating."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST", "SDKs", "CLI (tccli)", "Terraform provider", "web console"]
  auth_methods: ["api_keys", "cam_roles", "oauth2", "mfa"]
  regions_summary: "Global regions with a large Asia-Pacific footprint (dozens of regions/AZs); exact current list belongs on official Tencent Cloud docs"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Standard images/data and open protocols are portable; CAM policies, VPC/privatelink wiring, and managed-service APIs need re-provisioning elsewhere"
---

# Tencent Cloud

## Overview
Tencent Cloud is Tencent's proprietary hyperscale cloud: CVM virtual servers, TKE managed Kubernetes, databases, object/block storage, VPC networking, CDN/edge acceleration, media and AI services, sold globally with particular strength in Asia-Pacific. Infrastructure is managed through the web console, REST APIs/SDKs, `tccli`, and a Terraform provider.

## When to use
- You need a hyperscale cloud with strong Asia-Pacific presence, broad managed services (TKE Kubernetes, databases, CDN/edge, media/AI), or Tencent-ecosystem integration.

## When to avoid
- You need a self-hosted/private cloud you operate (CloudStack/OpenStack), data-residency that forbids this provider/regions, or a single simple VM host.

## Installation and setup
Create a Tencent Cloud account, enable MFA, create a least-privilege CAM role/API key pair (store only in secret storage), then configure `tccli` or Terraform per official docs:

```bash
pip install tccli # example; verify current installer in official Tencent Cloud docs
tccli configure # supply SecretId/SecretKey from secret storage, never committed
tccli cvm DescribeInstances # verify commands/regions in official docs
```

## Configuration and usage
Declare CVM/VPC/TKE resources in Terraform so regions, subnets, security groups, and tags are reviewed instead of clicked:

```
resource "tencentcloud_instance" "web" {
  instance_name = "web-1"     # example shape only; verify provider schema in official docs
  availability_zone = "<az>"
  image_id = "<image-id>"
  instance_type = "<type>"
}
```

## Limitations and trade-offs
- Broad catalogue means broad IAM/billing surface: untagged resources, forgotten snapshot/CDN charges, and over-privileged CAM keys are the usual surprises.
- Product names, regions, and documentation availability vary by international vs China-site accounts; verify the exact account surface before designing around a service.

## Security and trust
- One CAM role per project/workload, short-lived credentials in CI, and key rotation — a leaked SecretKey is account-root spending power.
- Default-deny security groups, private subnets for data services, and audit CAM/policy changes; console convenience is not a network policy.

## Version notes
- The hosted cloud is `unversioned` here and rolls continuously; SDK/`tccli`/Terraform-provider releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Tencent Cloud site describes global cloud products including CVM, edge/CDN acceleration, security, and container services; specific current pricing is not pinned here. | www.tencentcloud.com | 2026-12-11 |
| `ev-002` | Official Tencent Cloud documentation covers product APIs/SDKs, CVM/TKE, networking, databases, storage, and Terraform/CLI workflows. | www.tencentcloud.com | 2026-12-11 |

**Unknowns:** Exact current prices, product availability by region, and compliance certifications change over time; check official Tencent Cloud pricing/docs and region lists before budgeting or migrating.
