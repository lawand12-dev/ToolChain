---
schema_version: "2.0.0"
id: "tech:alibaba"
record_revision: 2
kind: "cloud_service"
name: "Alibaba Cloud"
aliases: ["Alibaba Cloud Computing", "Aliyun"]
summary: "Alibaba's Asia-Pacific-centred IaaS and PaaS cloud providing Elastic Compute Service VMs, Kubernetes, storage, networking, and managed databases through APIs, CLI, and console."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "api-first", "cli-first"]
maintainer:
  name: "Alibaba Cloud"
  type: "company"
  url: "https://www.alibabacloud.com"
links:
  official_site: "https://www.alibabacloud.com/"
  documentation: "https://www.alibabacloud.com/help/en"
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
  summary: "Proprietary cloud billed per resource, instance type, and region, often with negotiated contracts; current prices belong on official Alibaba Cloud pricing pages."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Basic Plan
      price_usd_month: 0
      summary: Included with all Alibaba Cloud services; free.
    - name: Developer Plan
      price_usd_month: null
      summary: $19.99 is deducted immediately after purchase; automatic renewal is optional. No monthly billing basis is stated.
    - name: Business Plan
      price_usd_month: null
      summary: Charges are based on usage of cloud products; automatic renewal is optional. Starting from USD 100.00.
    - name: Enterprise Plan
      price_usd_month: null
      summary: Charges are based on usage of cloud products; consult your business manager for details. Starting from USD 8,000.00.
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted cloud rolls continuously; the aliyun CLI and SDK releases roll independently and are not pinned in this entry."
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
    - statement: "You need cloud capacity and managed services in Asia-Pacific regions, or China-adjacent delivery built on Alibaba Cloud services."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You require a US/EU hyperscaler ecosystem, data-residency guarantees outside Alibaba regions, or English-first support SLAs."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Strong Asia-Pacific footprint and Alibaba-ecosystem services, traded against region, language, and compliance review overhead."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The Alibaba Cloud Terraform provider manages ECS instances, VPCs, and ACK clusters through Alibaba Cloud APIs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Alibaba Cloud Container Service for Kubernetes (ACK) provides managed Kubernetes on ECS and networking resources."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:aws"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are public cloud platforms; Alibaba Cloud is chosen for Alibaba-region services while AWS provides the global AWS service catalogue."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["access_key_id_secret", "ram_role", "outbound_network"]
  trust_notes: "Alibaba Cloud AccessKey pairs are root-grade: prefer RAM roles and STS temporary credentials, scope RAM policies narrowly, and rotate keys on staff changes."
evidence:
  - id: "ev-001"
    claim: "Official Alibaba Cloud site describes its cloud products; specific current prices are not pinned in this entry."
    source_url: "https://www.alibabacloud.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Alibaba Cloud documentation covers ECS, ACK Kubernetes, VPC networking, storage, RAM access control, CLI, and APIs."
    source_url: "https://www.alibabacloud.com/help/en"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Alibaba Cloud site presents Alibaba Cloud as a commercial cloud computing platform."
    source_url: "https://www.alibabacloud.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:alibaba: pricing.tiers (source: https://www.alibabacloud.com/en/pricing?_p_lc=1).'
    source_url: https://www.alibabacloud.com/en/pricing?_p_lc=1
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current prices, region list, and product availability change over time; check official Alibaba Cloud docs before budgeting."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST", "CLI (aliyun)", "SDKs"]
  auth_methods: ["access_key_id_secret", "ram_role", "sts_temporary_credentials"]
  regions_summary: "Asia-Pacific-centred global regions; exact current list, overseas-region availability, and compliance notes belong on official Alibaba Cloud docs"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "ECS images and object storage are portable; RAM policies, VPC wiring, and Alibaba PaaS services need re-provisioning elsewhere"
---

# Alibaba Cloud

## Overview
Alibaba Cloud is Alibaba's proprietary IaaS/PaaS cloud, strongest in Asia-Pacific: Elastic Compute Service (ECS) VMs, Container Service for Kubernetes (ACK), VPC networking, object/block storage, RDS managed databases, and a broad application-services catalogue. Access is through REST APIs, the `aliyun` CLI, SDKs, Terraform, and the console, with RAM for identity and access management.

## When to use
- You need cloud capacity and managed services in Asia-Pacific regions, or China-adjacent delivery built on Alibaba Cloud services.

## When to avoid
- You require a US/EU hyperscaler ecosystem, data-residency guarantees outside Alibaba regions, or English-first support SLAs.

## Installation and setup
Install the `aliyun` CLI, configure credentials from your secret manager (prefer a RAM role or STS credentials over a root AccessKey), and list a region:

```bash
aliyun configure
aliyun ecs DescribeRegions
```

## Configuration and usage
Manage fleets with the Alibaba Cloud Terraform provider and keep RAM policies least-privilege by resource group:

```hcl
resource "alibabacloud_ecs_instance" "web" {
  instance_name = "web-1"
  instance_type = "ecs.g7.large"
  # image/vswitch/security-group IDs come from the live region catalogue; do not copy stale IDs
}
```

## Limitations and trade-offs
- Region, language, and regulatory review overhead is real for regulated workloads outside Alibaba's home markets.
- Service parity and naming differ from AWS/GCP; migrations require per-service mapping, not just VM moves.

## Security and trust
- Never operate day-to-day from the root account AccessKey; use RAM users/roles with scoped policies and short-lived STS credentials.
- Audit RAM policy changes and AccessKey usage; a leaked root key is full-account compromise.

## Version notes
- The hosted cloud is `unversioned` here and rolls continuously; CLI/SDK releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Alibaba Cloud site describes its cloud products; specific current prices are not pinned in this entry. | alibabacloud.com | 2026-12-11 |
| `ev-002` | Official Alibaba Cloud documentation covers ECS, ACK Kubernetes, VPC networking, storage, RAM access control, CLI, and APIs. | alibabacloud.com | 2026-12-11 |

**Unknowns:** Exact current prices, region list, and product availability change over time; check official Alibaba Cloud docs before budgeting.
