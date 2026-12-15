---
schema_version: "2.0.0"
id: "tech:aws-kms"
record_revision: 2
kind: "cloud_service"
name: "AWS KMS"
aliases: []
summary: "AWS managed service creating and controlling customer-managed encryption keys in FIPS-validated HSMs, encrypting data across AWS services and applications through KMS APIs governed by IAM and key policies, with audit trails and rotation."
primary_category: "infrastructure-ops"
subcategory: "secrets-config"
tags: ["managed-saas", "secrets", "security", "api-first", "cli-first"]
maintainer:
  name: "AWS"
  type: "company"
  url: "https://aws.amazon.com/"
links:
  official_site: "https://aws.amazon.com/kms/"
  documentation: "https://docs.aws.amazon.com/kms/latest/developerguide/overview.html"
  repository: null
  changelog: null
  pricing: "https://aws.amazon.com/kms/pricing/"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary AWS service billed per customer-managed key and KMS request; current prices belong on official AWS KMS pricing/docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: Each KMS key $1/month (prorated hourly); automatic/on-demand key rotation adds $1/month capped at the second rotation; requests billed per API call beyond free tier.
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted AWS service rolls continuously; AWS CLI/SDK clients release independently and are not pinned here."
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
    - statement: "Your AWS workloads need customer-managed encryption keys (envelope encryption, key policies/grants, automatic rotation, CloudTrail audit) underpinning S3/RDS/Secrets Manager/app-level encryption."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a portable/multi-cloud key custodian (HSM/Vault PKI) or a general secrets store — KMS encrypts data/keys, Secrets Manager stores secret payloads."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Turnkey FIPS-validated HSM key custody deeply integrated with AWS services/IAM, traded against AWS lock-in (non-exportable key material) and per-request cost at high volume."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:aws"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "KMS keys are AWS resources used via IAM-governed APIs/CLI/SDKs, including by AWS services (S3, RDS, Secrets Manager) as their encryption custodian."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:secrets-manager"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "AWS Secrets Manager encrypts stored secrets with KMS keys (often customer-managed), so KMS key policies/grants gate secret decryption too."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:amazon-s3"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Amazon S3 objects can be encrypted with AWS KMS keys whose policies and grants control decryption."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["aws_iam_policies", "kms_key_policies", "outbound_network"]
  trust_notes: "KMS key policies and kms:Decrypt grants are decryption-root: least-privilege grants per principal/service, CloudTrail alerting on key admin/decrypt anomalies, and separation of key-admin vs key-user roles."
evidence:
  - id: "ev-001"
    claim: "Official AWS KMS site describes a managed service for creating/controlling cryptographic keys used to protect data across AWS services and applications; exact pricing is not pinned here."
    source_url: "https://aws.amazon.com/kms/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official AWS KMS documentation covers customer-managed vs AWS-managed keys, key policies/grants, envelope encryption, rotation, AWS service integration, and CloudTrail logging."
    source_url: "https://docs.aws.amazon.com/kms/latest/developerguide/overview.html"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official AWS KMS pricing page presents pricing for AWS Key Management Service usage."
    source_url: "https://aws.amazon.com/kms/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current key pricing/request tiers, FIPS/module and region availability, import/export (external key store) options, and quota limits are not pinned here; check official AWS KMS docs/pricing."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["REST (Query/JSON APIs)", "CLI", "SDKs", "web console"]
  auth_methods: ["aws_iam", "access_key", "instance_role"]
  regions_summary: "Regional AWS KMS endpoints (keys are regional unless multi-Region keys); exact current list belongs on official AWS docs"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Ciphertext can be decrypted while key access remains, but symmetric key material is non-exportable (external-key-store variants differ); migrations require re-encryption under a new custodian"
---

# AWS KMS

## Overview
AWS KMS is AWS's managed key-custody service: customer-managed keys live in FIPS-validated HSMs, data is envelope-encrypted (data keys encrypt your payload, KMS keys encrypt data keys), and every use is authorized by IAM plus key policies with grants for AWS services. S3, RDS, EBS, Secrets Manager, and your own applications can all custody keys through KMS, with automatic rotation and CloudTrail trails.

## When to use
- Your AWS workloads need customer-managed encryption keys (envelope encryption, key policies/grants, automatic rotation, CloudTrail audit) underpinning S3/RDS/Secrets Manager/app-level encryption.

## When to avoid
- You need a portable/multi-cloud key custodian (HSM/Vault PKI) or a general secrets store — KMS encrypts data/keys, Secrets Manager stores secret payloads.

## Installation and setup
Create/choose a customer-managed key with a tight key policy, then encrypt/decrypt via CLI/SDK from the workload role (never long-lived keys in code):

```bash
# Example AWS CLI shape only; verify commands/flags in official AWS KMS docs
aws kms create-key --description "app data key" # verify key-spec/policy flags per docs
aws kms encrypt --key-id <key-id> --plaintext fileb://./data.bin # example; verify per docs
```

## Configuration and usage
Separate key-admin from key-user duties in key policies/IAM and prefer grants for services over broad Decrypt permissions:

```
# Key-policy shape (example only; verify statements in official AWS KMS docs)
# - Sid: AllowUseByAppRole -> Principal: app role, Action: kms:Decrypt/GenerateDataKey, Resource: "*" (key-scoped)
# - Sid: AllowKeyAdmins   -> Principal: security admins only, Action: kms:ScheduleKeyDeletion/CreateGrant...
# Wildcard principals/actions belong in neither statement; review in PRs
```

## Limitations and trade-offs
- Key-material lock-in: standard KMS keys cannot be exported, so exit/re-encryption under another custodian is a planned migration, not a copy.
- KMS is encryption custody, not a secrets manager: secret payloads, rotation workflows, and app fetch live in Secrets Manager or your code.

## Security and trust
- A permissive key policy or kms:Decrypt grant is bulk-decryption power: scope by principal/encryption-context, audit CloudTrail, and alert on key-admin changes.
- Protect the AWS accounts/roles that administer keys as tier-zero assets; enable automatic rotation and test restore/decrypt paths before incidents.

## Version notes
- The hosted service is `unversioned` here and rolls continuously; AWS CLI/SDK and crypto-library releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official AWS KMS site describes a managed service for creating/controlling cryptographic keys used to protect data across AWS services and applications; exact pricing is not pinned here. | aws.amazon.com | 2026-12-11 |
| `ev-002` | Official AWS KMS documentation covers customer-managed vs AWS-managed keys, key policies/grants, envelope encryption, rotation, AWS service integration, and CloudTrail logging. | docs.aws.amazon.com | 2026-12-11 |

**Unknowns:** Exact current key pricing/request tiers, FIPS/module and region availability, import/export (external key store) options, and quota limits are not pinned here; check official AWS KMS docs/pricing.
