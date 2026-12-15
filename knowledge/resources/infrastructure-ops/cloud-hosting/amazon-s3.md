---
schema_version: "2.0.0"
id: "tech:amazon-s3"
record_revision: 2
kind: "cloud_service"
name: "Amazon S3"
aliases: ["S3", "Amazon Simple Storage Service"]
summary: "Amazon Web Services object storage for storing and retrieving data at any scale, with S3 APIs, storage classes, versioning, lifecycle rules and event notifications."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "object-storage", "api-first", "distributed-systems"]
maintainer: {name: "Amazon Web Services", type: "company", url: "https://aws.amazon.com/s3/"}
external_ids: {}
links: {official_site: "https://aws.amazon.com/s3/", documentation: "https://docs.aws.amazon.com/s3/index.html", repository: null, changelog: null, pricing: "https://aws.amazon.com/s3/pricing/", security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Pay-per-use storage, request and data-transfer pricing varies by class and region; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Usage-based pricing quoted on official page: $0.0265 per GB for the first '
platforms: ["cloud"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Rolling AWS service; buckets are pinned to one AWS Region and accessed through the S3 API."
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
    - {statement: "You store files, backups, media or data-lake objects and retrieve them by key through the S3 API or SDKs.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You need versioning, lifecycle transition to cheaper classes, or event notifications on object changes.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need POSIX file semantics, low-latency random-access file I/O or a relational query engine over the objects.", evidence_ids: ["ev-001"]}
    - {statement: "You cannot accept AWS-region pinning and egress pricing for your data placement requirements.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Durable, eleven-nines style object storage at huge scale traded against per-request and egress costs and bucket-policy complexity.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:cloudflare-r2", relation: "alternative_to", status: "conditional", conditions: "Both expose S3-compatible object APIs; R2 pairs with Cloudflare networking, S3 pairs with the wider AWS service set.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:aws", relation: "works_with", status: "verified", conditions: "S3 is an AWS service integrated with IAM, Lambda triggers, CloudFront and the AWS SDKs and CLI.", evidence_ids: ["ev-001"]}
  - target_id: "tech:aws-lambda"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "S3 event notifications can trigger Lambda functions when objects are created or changed in a bucket."
    status: "verified"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["aws_iam_credentials", "outbound_https"]
  trust_notes: "Default to Block Public Access, scope bucket policies to least privilege, and use presigned URLs instead of public objects."
evidence:
  - {id: "ev-001", claim: "Official AWS S3 documentation covers buckets, objects, storage classes, versioning, lifecycle and access control through the S3 API.", source_url: "https://docs.aws.amazon.com/s3/index.html", source_tier: "tier1_official_primary", version_scope: "rolling", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Amazon S3 product page describes object storage for data backup, archives, data lakes and static websites at any scale.", source_url: "https://aws.amazon.com/s3/", source_tier: "tier1_official_primary", version_scope: "rolling", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Amazon S3 pricing page presents S3 storage under usage-based commercial pricing by class and request."
    source_url: "https://aws.amazon.com/s3/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: versions.scheme set to unversioned; no product version numbering found (source: https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-s3-metadata-removes-monthly-fee-live-inventory-tables/). AWS What''s New S3 entry is a dated featu…'
    source_url: https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-s3-metadata-removes-monthly-fee-live-inventory-tables/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Latest stable release is not pinned for this rolling AWS service (null); SDK and API versions are pinned in client code instead."
  - "Exact storage, request and egress prices by class and region were not pinned; confirm them on the live pricing page before budgeting."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST (S3 API)", "AWS SDKs", "AWS CLI"]
  auth_methods: ["AWS IAM credentials", "presigned URLs"]
  regions_summary: "AWS Regions worldwide; each bucket is pinned to a single Region"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "High through the S3 API and standard object formats; egress charges and AWS-specific policies do not transfer automatically."
---

# Amazon S3

## Overview
Amazon S3 is AWS object storage: data is stored as objects in region-pinned buckets and accessed by key through a REST API, the AWS CLI and SDKs in every major language. Storage classes trade durability and retrieval speed against cost, and features such as versioning, lifecycle rules, replication and event notifications make S3 the default file-scale store in AWS architectures. It is not a file system or a database.

## When to use
- You store files, backups, media or data-lake objects and retrieve them by key through the S3 API or SDKs.
- You need versioning, lifecycle transition to cheaper classes, or event notifications on object changes.

## When to avoid
- You need POSIX file semantics, low-latency random-access file I/O or a relational query engine over the objects.
- You cannot accept AWS-region pinning and egress pricing for your data placement requirements.

## Installation and setup
S3 is hosted; install the AWS CLI or an SDK and authenticate with IAM credentials scoped to the buckets you need:

```bash
aws configure  # or set AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY via your IAM setup
aws s3api create-bucket --bucket my-app-data --region eu-west-1 \
  --create-bucket-configuration LocationConstraint=eu-west-1
aws s3 cp ./build/report.pdf s3://my-app-data/reports/report.pdf
```

Regions outside us-east-1 require the location constraint shown above.

## Configuration and usage
List objects and generate a short-lived presigned download URL instead of making objects public:

```bash
aws s3 ls s3://my-app-data/reports/
aws s3 presign s3://my-app-data/reports/report.pdf --expires-in 900
```

Enable Block Public Access and versioning on the bucket, and scope IAM policies to the exact prefixes the workload needs.

## Limitations and trade-offs
- Durable object storage at huge scale traded against per-request and egress costs and bucket-policy complexity.
- Strong consistency is per-operation; listing and conditional writes still need application care at high key churn.
- Storage-class minimum durations and retrieval fees can surprise lifecycle designs.

## Security and trust
- Default to Block Public Access, prefer presigned URLs over public objects, and encrypt sensitive buckets with SSE.
- Scope IAM policies to specific buckets and prefixes; never share root or long-lived admin keys with applications.
- Log bucket access with CloudTrail/S3 server access logging for high-value buckets.

## Version notes
- S3 is a rolling AWS service with no pinned latest_stable in this record (null per policy); pin AWS CLI/SDK versions in your own tooling.
- Re-check storage, request and egress prices per class and Region on the live AWS pricing page.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | S3 buckets, classes, versioning, access control | docs.aws.amazon.com/s3 | 2026-12-11 |
| `ev-002` | Official Amazon S3 product overview | aws.amazon.com/s3 | 2026-12-11 |

**Unknowns:** Latest stable release is not pinned for this rolling AWS service (null); SDK and API versions are pinned in client code instead. Exact storage, request and egress prices by class and region were not pinned; confirm them on the live pricing page before budgeting.
