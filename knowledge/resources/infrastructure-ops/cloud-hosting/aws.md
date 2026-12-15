---
schema_version: "2.0.0"
id: "tech:aws"
record_revision: 2
kind: "cloud_service"
name: "Amazon Web Services"
aliases: []
summary: "Amazon's global IaaS/PaaS cloud spanning compute, storage, databases, and managed services, operated through the AWS CLI, SDKs, APIs, and consoles."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "api-first", "serverless"]
maintainer:
  name: "Amazon Web Services"
  type: "company"
  url: "https://aws.amazon.com"
links:
  official_site: "https://aws.amazon.com"
  documentation: "https://docs.aws.amazon.com/cli/latest/userguide/"
  repository: null
  changelog: null
  pricing: "https://aws.amazon.com/pricing/"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary cloud billed by usage across hundreds of services; current prices belong on official AWS pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Usage-based per service with no long-term contracts required; representative AWS Lambda unit pricing: $0.20 per million requests and $0.0000166667 per GB-second of compute.'
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted cloud continuously updated; account-level services have no single product version."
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
    - statement: "You need AWS compute, storage, managed databases, or serverless services and want the AWS CLI/SDK automation surface around them."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You require a fully self-hosted or single-vendor-free deployment, or your workload is a simple static site better served by a lightweight PaaS."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Unmatched service breadth and integrations, traded against IAM complexity, sprawling pricing, and cloud-specific APIs."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Terraform/OpenTofu provision AWS resources through the AWS provider with the same credentials model."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:gcp"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "AWS and Google Cloud are both hyperscale public clouds spanning compute, storage, and managed services."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Managed Kubernetes runs on AWS through Amazon EKS."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["aws_credentials", "outbound_network"]
  trust_notes: "Prefer short-lived IAM role/STS credentials (OIDC federation in CI) over long-lived access keys; scope policies per workload and never commit keys or state files containing secrets."
evidence:
  - id: "ev-001"
    claim: "Official AWS site describes Amazon Web Services and links current pricing; specific service prices are not pinned in this entry."
    source_url: "https://aws.amazon.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official AWS CLI documentation covers installing and configuring the AWS CLI and operating AWS services from the terminal."
    source_url: "https://docs.aws.amazon.com/cli/latest/userguide/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official AWS pricing page indexes pricing for AWS services across regions and usage dimensions."
    source_url: "https://aws.amazon.com/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:aws: pricing.tiers (source: https://aws.amazon.com/lambda/pricing/).'
    source_url: https://aws.amazon.com/lambda/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current prices, commitments, and regional availability differ per service and change over time; check official AWS pricing before budgeting."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST", "CLI", "SDKs (per-service APIs)"]
  auth_methods: ["iam", "sts_session_token", "sso", "oauth2"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Standard protocols (S3, RDS, containers) ease exit; IAM, networking, and managed-service glue need migration work"
---

# Amazon Web Services

## Overview
Amazon Web Services (AWS) is Amazon's proprietary global cloud providing IaaS and managed services — compute, containers, serverless functions, object storage, relational and NoSQL databases, networking, and IAM — across many regions. The AWS CLI, SDKs, and per-service APIs (largely REST/JSON) automate administration, while IAM roles and STS tokens secure access. Specific service prices are deliberately not pinned here.

## When to use
- You need AWS compute, storage, managed databases, or serverless services and want the AWS CLI/SDK automation surface around them.

## When to avoid
- You require a fully self-hosted or single-vendor-free deployment, or your workload is a simple static site better served by a lightweight PaaS.

## Installation and setup
On Linux the official installer drops `aws` on your PATH; `aws configure` stores a default profile. In CI prefer OIDC-to-role federation over static keys.

```bash
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o awscliv2.zip
unzip awscliv2.zip && sudo ./aws/install
aws configure
```

## Configuration and usage
Verify identity before any mutation and always select a region explicitly in automation:

```bash
aws sts get-caller-identity
aws s3 ls
aws ec2 describe-instances --region us-east-1
```

## Limitations and trade-offs
- IAM policy design and service sprawl are the dominant operational risk; over-permissive roles are a common breach path.
- Usage pricing varies per service and dimension; untagged or idle resources silently inflate bills.

## Security and trust
- Use least-privilege IAM roles with short-lived STS sessions; disable console/root access keys for automation.
- Tag resources for cost ownership, enable CloudTrail, and review policies with IAM Access Analyzer before production.

## Version notes
- AWS is a continuously updated hosted cloud (`unversioned`); individual service APIs and the AWS CLI version independently.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official AWS site describes Amazon Web Services and links current pricing; specific service prices are not pinned in this entry. | aws.amazon.com | 2026-12-11 |
| `ev-002` | Official AWS CLI documentation covers installing and configuring the AWS CLI and operating AWS services from the terminal. | docs.aws.amazon.com | 2026-12-11 |

**Unknowns:** Exact current prices, commitments, and regional availability differ per service and change over time; check official AWS pricing before budgeting.
