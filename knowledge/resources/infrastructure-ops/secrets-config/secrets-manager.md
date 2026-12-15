---
schema_version: "2.0.0"
id: "tech:secrets-manager"
record_revision: 2
kind: "cloud_service"
name: "AWS Secrets Manager"
aliases: ["Secrets Manager"]
summary: "AWS managed secrets service storing, encrypting, rotating, and auditing application credentials and API keys, retrieved at runtime through IAM-scoped APIs, SDKs, and the AWS CLI."
primary_category: "infrastructure-ops"
subcategory: "secrets-config"
tags: ["managed-saas", "secrets", "security", "api-first"]
maintainer:
  name: "Amazon Web Services"
  type: "company"
  url: "https://aws.amazon.com"
links:
  official_site: "https://aws.amazon.com/secrets-manager/"
  documentation: "https://docs.aws.amazon.com/secretsmanager/latest/userguide/"
  repository: null
  changelog: null
  pricing: "https://aws.amazon.com/secrets-manager/pricing/"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary AWS service billed per secret stored and per API request, plus KMS usage; current prices belong on official AWS Secrets Manager pricing docs."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Pay per secret stored and API calls: $0.40 per secret/month and $0.05 per 10,000 API calls; no upfront costs or long-term contracts.'
platforms: ["cloud", "linux", "macos", "windows"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted AWS service rolls continuously; applications reach it through IAM-scoped APIs/SDKs in the region where each secret lives."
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
    - statement: "Your workloads are on AWS and you want managed secret storage with KMS encryption, automatic rotation for supported databases, and audit trails."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need multi-cloud/air-gapped secret custody, dynamic short-lived credentials, or a PKI engine — where Vault-class systems fit."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Native IAM/KMS/CloudTrail integration with zero custody operations, traded against per-secret/per-request metering and AWS lock-in."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:doppler"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "AWS-native managed alternative to Doppler for teams already standardised on IAM, running workloads inside AWS accounts."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:hashicorp-vault"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Managed, AWS-scoped alternative to HashiCorp Vault for static/rotatable cloud credentials without operating servers."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:aws"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "AWS Secrets Manager integrates with AWS IAM and KMS for access control and encryption of stored secrets."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["aws_iam_role", "kms_key_access", "outbound_network"]
  trust_notes: "secretsmanager:GetSecretValue on broad resources is bulk credential disclosure: scope by secret ARN and task/workload role, enable CloudTrail alerting, and separate KMS key admin from read access."
evidence:
  - id: "ev-001"
    claim: "Official AWS Secrets Manager site describes the managed secrets service; specific current prices are not pinned in this entry."
    source_url: "https://aws.amazon.com/secrets-manager/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Secrets Manager documentation covers creating/versioning secrets, rotation, IAM/KMS integration, retrieval APIs, and regional behaviour."
    source_url: "https://docs.aws.amazon.com/secretsmanager/latest/userguide/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official AWS pricing page lists Secrets Manager pricing for managed secret storage."
    source_url: "https://aws.amazon.com/secrets-manager/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current per-secret and per-request prices, rotation-supported engines, and region limits change over time; check official AWS docs before budgeting."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST JSON APIs", "CLI (aws secretsmanager)", "SDKs"]
  auth_methods: ["aws_iam", "iam_role", "instance_or_task_role"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Secret values are retrievable via API; rotation schedules, KMS policies, replicas, and IAM grants need re-creation in the target store"
---

# AWS Secrets Manager

## Overview
AWS Secrets Manager is AWS's managed secrets service: credentials, API keys, and connection strings are stored encrypted with AWS KMS, versioned, optionally auto-rotated (for supported RDS/Aurora/DocumentDB/Redshift secrets and custom Lambda rotators), and fetched at runtime by IAM-scoped workloads. Every read/write is CloudTrail-auditable, and secrets live in a single AWS Region unless cross-region replication is configured.

## When to use
- Your workloads are on AWS and you want managed secret storage with KMS encryption, automatic rotation for supported databases, and audit trails.

## When to avoid
- You need multi-cloud/air-gapped secret custody, dynamic short-lived credentials, or a PKI engine — where Vault-class systems fit.

## Installation and setup
There is no agent to install: grant the workload role `secretsmanager:GetSecretValue` on the exact secret ARN (and KMS decrypt on its key), then create the secret:

```bash
aws secretsmanager create-secret \
  --name prod/app/db \
  --secret-string '{"username":"app","password":"<generated>"}'
aws secretsmanager describe-secret --secret-id prod/app/db
```

## Configuration and usage
Applications fetch at startup (and on rotation events), caching briefly rather than hammering the API per request:

```bash
aws secretsmanager get-secret-value --secret-id prod/app/db \
  --query SecretString --output text
```

## Limitations and trade-offs
- Per-secret monthly plus per-request pricing punishes fetching secrets in hot loops; cache in-process with short TTLs.
- Secrets are regional and AWS-scoped: multi-cloud estates still need a cross-cloud store or sync layer beside it.

## Security and trust
- Scope `GetSecretValue` by ARN to the consuming workload role; never grant `secretsmanager:*` or `Resource: *` to app roles.
- Alert on CloudTrail `GetSecretValue` anomalies (new principals, crossRegion volume), and rotate any secret whose readers changed.

## Version notes
- The hosted service is `unversioned` here and rolls continuously; SDK/CLI releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official AWS Secrets Manager site describes the managed secrets service; specific current prices are not pinned in this entry. | aws.amazon.com | 2026-12-11 |
| `ev-002` | Official Secrets Manager documentation covers creating/versioning secrets, rotation, IAM/KMS integration, retrieval APIs, and regional behaviour. | docs.aws.amazon.com | 2026-12-11 |

**Unknowns:** Exact current per-secret and per-request prices, rotation-supported engines, and region limits change over time; check official AWS docs before budgeting.
