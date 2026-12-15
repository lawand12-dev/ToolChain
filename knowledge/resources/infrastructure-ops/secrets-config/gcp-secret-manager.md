---
schema_version: "2.0.0"
id: "tech:gcp-secret-manager"
record_revision: 2
kind: "cloud_service"
name: "Google Secret Manager"
aliases: []
summary: "Google Cloud managed service storing API keys, passwords, certificates, and other sensitive data with automatic encryption, IAM-scoped access, versioning, replication, and audit logging for applications and workloads."
primary_category: "infrastructure-ops"
subcategory: "secrets-config"
tags: ["managed-saas", "secrets", "security", "api-first", "cli-first"]
maintainer:
  name: "Google"
  type: "company"
  url: "https://cloud.google.com/"
links:
  official_site: "https://cloud.google.com/secret-manager"
  documentation: "https://cloud.google.com/secret-manager/docs"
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
  summary: "Proprietary Google Cloud service billed per secret version/access operation; current prices belong on official Google Cloud pricing/docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: Active secret versions free for first 6/account, then $0.000082192/hour per version (about $0.06/month); access operations free to 10,000/month, then $0.03 per 10,000.
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted Google Cloud service rolls continuously; gcloud/SDK clients release independently and are not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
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
    - statement: "Your Google Cloud workloads need managed secrets with IAM-scoped access, automatic encryption/replication, versioning, and audit logs without running a vault cluster."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need portable/self-hosted secret custody across clouds/on-premises (Vault/OpenBao), dynamic database credentials/PKI depth, or non-GCP deployment."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Zero-operations GCP-native secrets with tight IAM integration, traded against Google lock-in and a narrower feature set than a full vault platform."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:gcp"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Secret Manager is a Google Cloud API accessed with Google IAM/service-account identities from GCP workloads via REST/gcloud/SDKs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:hashicorp-vault"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Managed GCP secrets alternative to self-hosted HashiCorp Vault for GCP-only teams preferring Google-operated storage over vault/cluster operations."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:azure-keyvault"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Azure Key Vault is Microsoft's hosted secrets service, an alternative to Google Cloud Secret Manager."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["google_iam_roles", "service_account", "outbound_network"]
  trust_notes: "secretmanager.admin / accessor roles are secret-root: per-workload service accounts, least-privilege accessor roles per secret, and Cloud Audit Logs review."
evidence:
  - id: "ev-001"
    claim: "Official Google Cloud Secret Manager pages describe storing secrets with automatic encryption, IAM access control, versioning, and replication; exact pricing is not pinned here."
    source_url: "https://cloud.google.com/secret-manager"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Secret Manager documentation covers creating secrets/versions, IAM permissions, accessing secrets from applications, rotation guidance, and audit logging."
    source_url: "https://cloud.google.com/secret-manager/docs"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Google Cloud pages describe Secret Manager as a managed secrets service offered under Google Cloud proprietary terms."
    source_url: "https://cloud.google.com/secret-manager"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:gcp-secret-manager: pricing.tiers (source: https://cloud.google.com/secret-manager/pricing).'
    source_url: https://cloud.google.com/secret-manager/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current pricing per version/access, replication/automatic-rotation feature availability, quotas, and region options are not pinned here; check official Google Cloud docs/pricing."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["REST", "gRPC", "CLI (gcloud)", "SDKs"]
  auth_methods: ["google_iam", "service_account", "oauth2"]
  regions_summary: "Global serverless storage with optional regional replication pinning; exact current options belong on official Google Cloud docs"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Secret payloads can be read/exported with sufficient IAM rights and re-stored elsewhere; IAM bindings, annotations, and workload wiring need re-provisioning off GCP"
---

# Google Secret Manager

## Overview
Google Secret Manager is GCP's managed secrets store: create a secret, add versioned payloads, and grant per-secret IAM roles (`secretmanager.secretAccessor` and friends) to service accounts; Google encrypts payloads automatically, replicates them, and records access in Cloud Audit Logs. Workloads fetch secrets at runtime via API/gcloud/SDKs instead of embedding credentials in code or images.

## When to use
- Your Google Cloud workloads need managed secrets with IAM-scoped access, automatic encryption/replication, versioning, and audit logs without running a vault cluster.

## When to avoid
- You need portable/self-hosted secret custody across clouds/on-premises (Vault/OpenBao), dynamic database credentials/PKI depth, or non-GCP deployment.

## Installation and setup
Enable the API, create a secret/version with gcloud (payload from secret storage, never committed), and grant only the workload service account accessor rights:

```bash
# Example gcloud shape only; verify commands/flags in official Google Cloud docs
gcloud secrets create db-password --replication-policy=automatic
gcloud secrets versions add db-password --data-file=./secret.txt # never commit the file; verify flags per docs
```

## Configuration and usage
Scope IAM per secret and per workload identity; rotate by adding versions and disabling old ones rather than editing payloads in place:

```
# IAM binding example shape only; verify roles/members in official docs
# roles/secretmanager.secretAccessor -> serviceAccount:app@<project>.iam.gserviceaccount.com
# Grant on the single secret resource, not the project, wherever feasible (per docs)
```

## Limitations and trade-offs
- GCP-only custody: no on-premises/multi-cloud vault plane, dynamic secrets, or PKI — those need Vault/OpenBao or additional GCP services.
- Simplicity cuts both ways: advanced policy-as-code, lease/expiry workflows, and cross-cloud federation are thinner than Vault-class platforms.

## Security and trust
- Accessor/admin IAM is secret-root: per-workload service accounts, per-secret bindings, and audit-log alerting on read/grant changes.
- Rotate by versioning (add new, disable old), never commit payload files, and keep production secret access away from human long-lived keys.

## Version notes
- The hosted service is `unversioned` here and rolls continuously; gcloud/SDK releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Google Cloud Secret Manager pages describe storing secrets with automatic encryption, IAM access control, versioning, and replication; exact pricing is not pinned here. | cloud.google.com | 2026-12-11 |
| `ev-002` | Official Secret Manager documentation covers creating secrets/versions, IAM permissions, accessing secrets from applications, rotation guidance, and audit logging. | cloud.google.com | 2026-12-11 |

**Unknowns:** Exact current pricing per version/access, replication/automatic-rotation feature availability, quotas, and region options are not pinned here; check official Google Cloud docs/pricing.
