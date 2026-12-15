---
schema_version: "2.0.0"
id: "tech:ibm-cloud"
record_revision: 2
kind: "cloud_service"
name: "IBM Cloud"
aliases: []
summary: "IBM's enterprise cloud platform spanning virtual servers and bare metal, containers/Kubernetes/OpenShift, databases, AI services, and security tooling delivered worldwide through REST APIs, CLI, Terraform, SDKs, and console."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "api-first", "cli-first", "serverless"]
maintainer:
  name: "IBM"
  type: "company"
  url: "https://www.ibm.com/cloud"
links:
  official_site: "https://www.ibm.com/cloud"
  documentation: "https://cloud.ibm.com/docs"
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
  summary: "Proprietary cloud billed by consumed infrastructure and services; current prices belong on official IBM Cloud pricing/docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Pay-As-You-Go
      price_usd_month: null
      summary: Pay monthly for billable services and usage; access the full IBM Cloud catalog, including Free and Lite plans, with no long-term commitments.
    - name: Enterprise Savings Plan
      price_usd_month: null
      summary: Commit to spend a certain amount on IBM Cloud; billed monthly based on usage, with discounts across the platform that continue after reaching the committed amount.
    - name: Lite plans
      price_usd_month: null
      summary: No-cost service plans, available at no cost ever.
    - name: Free plans
      price_usd_month: null
      summary: Services offer monthly free allowances; free service plans are available alongside billable services.
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted cloud rolls continuously; IBM Cloud CLI/plugins and providers release independently and are not pinned here."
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
    - statement: "You standardise on IBM for enterprise hybrid cloud, OpenShift/Kubernetes, bare-metal/VSI, or IBM data/AI services and want them under IAM-controlled APIs, CLI, and Terraform."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You want the simplest public-cloud bill, a region/service IBM does not offer, or are already standardised on AWS/Azure/GCP managed services."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deep enterprise/hybrid and regulated-industry breadth (including OpenShift and bare metal), traded against a smaller public-cloud ecosystem and service depth than the top hyperscalers."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "IBM Cloud resources can be provisioned through IBM's Terraform provider and REST APIs per official docs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:aws"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Hyperscaler alternative to AWS for teams comparing enterprise hybrid/OpenShift, pricing, regions, and IAM-governed services."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "IBM Cloud Kubernetes Service and OpenShift run managed Kubernetes clusters on IBM Cloud."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["ibm_iam_identity", "api_key", "ssh_keys", "outbound_network"]
  trust_notes: "IBM Cloud API keys act with the IAM identity's permissions: use scoped service IDs/API keys per workload, store them only in secret storage, and review IAM policies as code."
evidence:
  - id: "ev-001"
    claim: "Official IBM Cloud site describes IBM Cloud infrastructure, Kubernetes/OpenShift, databases, AI, and security services; exact prices/plans are not pinned here."
    source_url: "https://www.ibm.com/cloud"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official IBM Cloud documentation covers IAM, VPC/virtual servers, Kubernetes/OpenShift, CLI (ibmcloud), SDKs, and Terraform provider workflows."
    source_url: "https://cloud.ibm.com/docs"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official IBM Cloud site describes IBM Cloud infrastructure and services offered under IBM commercial terms."
    source_url: "https://www.ibm.com/cloud"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:ibm-cloud: pricing.tiers (source: https://www.ibm.com/products/cloud/pricing).'
    source_url: https://www.ibm.com/products/cloud/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current service catalogue, region availability, quotas, and prices change over time; check official IBM Cloud docs/pricing and service-specific limits before committing."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST", "CLI", "web console", "SDKs", "Terraform provider"]
  auth_methods: ["ibm_iam", "api_key", "ssh_keys"]
  regions_summary: "Global IBM Cloud regions and zones; exact current list belongs on official IBM Cloud docs"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "VM/container images and data exports are portable; IBM IAM, VPC, and managed-service wiring need re-provisioning elsewhere"
---

# IBM Cloud

## Overview
IBM Cloud is IBM's worldwide enterprise cloud: VPC virtual servers and bare metal, Red Hat OpenShift/Kubernetes, Cloud Foundry/Code Engine serverless-style runtimes, managed databases, Watson/AI services, and security/compliance tooling under IBM IAM. Automation is through REST APIs, the `ibmcloud` CLI, SDKs, and a Terraform provider.

## When to use
- You standardise on IBM for enterprise hybrid cloud, OpenShift/Kubernetes, bare-metal/VSI, or IBM data/AI services and want them under IAM-controlled APIs, CLI, and Terraform.

## When to avoid
- You want the simplest public-cloud bill, a region/service IBM does not offer, or are already standardised on AWS/Azure/GCP managed services.

## Installation and setup
Create an IBM Cloud account/IAM identity, scope a service ID or API key in secret storage, install the IBM Cloud CLI per official docs, then verify access:

```bash
export IBMCLOUD_API_KEY="…" # from secret storage, never committed
ibmcloud login --apikey "$IBMCLOUD_API_KEY" # example; verify current CLI flags in official IBM Cloud docs
ibmcloud version # verify in official docs
```

## Configuration and usage
Model VPC, clusters, and IAM in Terraform rather than console clicks so enterprise guardrails are reviewable:

```
# Example Terraform shape only; verify provider/resource names in official IBM provider docs
provider "ibm" { region = "<region>" }
# resource "ibm_is_vpc" "main" { name = "main" } # verify current schema before use
```

## Limitations and trade-offs
- Service depth and third-party ecosystem are thinner than AWS/Azure/GCP in many managed niches; check the exact service, not the marketing catalogue.
- IAM, quota, and region model differ from other clouds; migrations mean re-expressing identity/networking, not just lifting VMs.

## Security and trust
- Scope IBM IAM service IDs per workload/environment and rotate API keys; a broad owner key in CI is cloud-root.
- Keep Terraform/IAM changes reviewed and audited (IBM Cloud Activity Tracker); protect SSH keys and VPC rules like production firewall code.

## Version notes
- The hosted cloud is `unversioned` here and rolls continuously; CLI, SDK, and Terraform provider releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official IBM Cloud site describes IBM Cloud infrastructure, Kubernetes/OpenShift, databases, AI, and security services; exact prices/plans are not pinned here. | ibm.com | 2026-12-11 |
| `ev-002` | Official IBM Cloud documentation covers IAM, VPC/virtual servers, Kubernetes/OpenShift, CLI (ibmcloud), SDKs, and Terraform provider workflows. | cloud.ibm.com | 2026-12-11 |

**Unknowns:** Exact current service catalogue, region availability, quotas, and prices change over time; check official IBM Cloud docs/pricing and service-specific limits before committing.
