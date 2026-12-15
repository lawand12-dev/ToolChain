---
schema_version: "2.0.0"
id: "tech:amazon-ec2"
record_revision: 2
kind: "cloud_service"
name: "Amazon EC2"
aliases: ["EC2", "Elastic Compute Cloud"]
summary: "Amazon Web Services virtual servers (instances) with configurable instance types, AMIs, block storage and networking for running applications under your own OS-level control."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "api-first", "iac", "distributed-systems"]
maintainer: {name: "Amazon Web Services", type: "company", url: "https://aws.amazon.com/ec2/"}
external_ids: {}
links: {official_site: "https://aws.amazon.com/ec2/", documentation: "https://docs.aws.amazon.com/ec2/latest/userguide/", repository: null, changelog: null, pricing: "https://aws.amazon.com/ec2/pricing/", security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Pay-per-use instance, storage and network pricing varies by type and Region; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: On-Demand Instances
      price_usd_month: null
      summary: Pay-as-you-go compute capacity by the hour or second; no upfront payment or long-term commitment.
    - name: Savings Plan
      price_usd_month: null
      summary: Savings Plans can reduce your bill by up to 72% compared to On-Demand prices in exchange for a usage commitment.
    - name: Spot Instances
      price_usd_month: null
      summary: Uses spare Amazon EC2 capacity; available at a discount of up to 90% compared to On-Demand prices.
    - name: AWS Free Tier
      price_usd_month: 0
      summary: Try Amazon EC2 at no cost with AWS Free Tier.
platforms: ["cloud"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Rolling AWS service; you own patching, configuration and uptime of instances you launch."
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
    - {statement: "You need full OS control on a virtual server: custom AMI, GPU instance, long-running daemon or legacy workload.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You provision instances declaratively with IaC and want IAM instance profiles instead of SSH-managed credentials.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You only need stateless request handlers and do not want to patch, scale or replace servers yourself.", evidence_ids: ["ev-001"]}
    - {statement: "You cannot operate the guest OS (patching, agents, backups) that EC2 leaves with the customer.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Maximum control over machine image and networking traded against full operational responsibility for the guest OS.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:terraform", relation: "integrates_with", status: "conditional", conditions: "Terraform provisions EC2 instances, security groups and IAM profiles declaratively against the AWS provider.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:docker", relation: "works_with", status: "conditional", conditions: "Docker Engine commonly runs container workloads on EC2 instances provisioned with user data or AMIs.", evidence_ids: ["ev-001"]}
  - target_id: "tech:aws"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "EC2 is an AWS compute service integrated with IAM, AWS networking, storage, and SDKs across the AWS platform."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["aws_iam_credentials", "outbound_https"]
  trust_notes: "Prefer IAM instance profiles over keys on disk, restrict security groups by source, and patch the guest OS promptly."
evidence:
  - {id: "ev-001", claim: "Official EC2 user guide covers instance types, AMIs, block storage, networking, security groups and IAM roles for instances.", source_url: "https://docs.aws.amazon.com/ec2/latest/userguide/", source_tier: "tier1_official_primary", version_scope: "rolling", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Amazon EC2 product page describes secure, resizable compute capacity in the AWS Cloud with many instance types.", source_url: "https://aws.amazon.com/ec2/", source_tier: "tier1_official_primary", version_scope: "rolling", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Amazon EC2 pricing page presents EC2 capacity under usage-based commercial pricing options."
    source_url: "https://aws.amazon.com/ec2/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: versions.scheme set to unversioned; no product version numbering found (source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/amazon-ec2-release-notes.rss). EC2 release notes are dated feature entries only, e.g. ''EC2 Instance Con…'
    source_url: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/amazon-ec2-release-notes.rss
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Latest stable release is not pinned for this rolling AWS service (null); instance generations and AMIs change without a service version."
  - "Exact per-instance hourly prices by type, Region and billing option were not pinned; confirm them on the live pricing page."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST (EC2 API)", "AWS SDKs", "AWS CLI"]
  auth_methods: ["AWS IAM credentials", "IAM instance profile roles", "SSH key pairs"]
  regions_summary: "AWS Regions and Availability Zones worldwide"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Moderate: AMIs, instance metadata and VPC networking are AWS-specific, while the guest OS and application artefacts are portable."
---

# Amazon EC2

## Overview
Amazon EC2 provides resizable virtual servers in the AWS Cloud. You choose an instance type (CPU, memory, GPU and network capacity), a machine image (AMI), block storage and VPC networking, and AWS runs the VM. Unlike managed application services, EC2 leaves the guest operating system, patching and configuration entirely with the customer.

## When to use
- You need full OS control on a virtual server: custom AMI, GPU instance, long-running daemon or legacy workload.
- You provision instances declaratively with IaC and want IAM instance profiles instead of SSH-managed credentials.

## When to avoid
- You only need stateless request handlers and do not want to patch, scale or replace servers yourself.
- You cannot operate the guest OS (patching, agents, backups) that EC2 leaves with the customer.

## Installation and setup
EC2 is hosted; install the AWS CLI or an SDK and authenticate with IAM credentials scoped to the VPC and instances you manage:

```bash
aws configure  # or set AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY via your IAM setup
aws ec2 run-instances --image-id ami-0123456789abcdef0 \
  --instance-type t3.micro --key-name my-key \
  --security-group-ids sg-0123456789abcdef0 --count 1
```

Replace the AMI, key pair and security group with values from your own account and Region.

## Configuration and usage
Attach an IAM instance profile so software on the instance gets scoped credentials without keys on disk:

```bash
aws iam create-instance-profile --instance-profile-name app-profile
aws iam add-role-to-instance-profile --instance-profile-name app-profile --role-name app-role
aws ec2 associate-iam-instance-profile --instance-ids i-0123456789abcdef0 \
  --iam-instance-profile Name=app-profile
```

Then deploy with user data, an AMI you bake, or configuration management of your choice.

## Limitations and trade-offs
- Maximum control over machine image and networking traded against full operational responsibility for the guest OS.
- Stopped instances still incur storage charges for attached EBS volumes and reserved addresses.
- Manual instance management does not scale; production use needs Auto Scaling groups or IaC.

## Security and trust
- Prefer IAM instance profiles over access keys stored on the instance, and scope the role to only the APIs the workload needs.
- Restrict security groups by source address and port; never open SSH to the world by default.
- Patch the guest OS, enable detailed monitoring, and treat AMIs and user data as untrusted input until reviewed.

## Version notes
- EC2 is a rolling AWS service with no pinned latest_stable in this record (null per policy); pin AMI IDs and instance types in your own templates.
- Re-check instance pricing per type, Region and billing option on the live AWS pricing page.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | EC2 instances, AMIs, networking, IAM roles | docs.aws.amazon.com/ec2 | 2026-12-11 |
| `ev-002` | Official Amazon EC2 product overview | aws.amazon.com/ec2 | 2026-12-11 |

**Unknowns:** Latest stable release is not pinned for this rolling AWS service (null); instance generations and AMIs change without a service version. Exact per-instance hourly prices by type, Region and billing option were not pinned; confirm them on the live pricing page.
