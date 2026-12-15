---
schema_version: "2.0.0"
id: "tech:gcp"
record_revision: 2
kind: "cloud_service"
name: "Google Cloud Platform"
aliases: []
summary: "Google Cloud Platform providing global IaaS and managed compute, storage, data, and AI services, operated through gcloud, client libraries, and REST/gRPC APIs."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "api-first", "serverless"]
maintainer:
  name: "Google Cloud"
  type: "company"
  url: "https://cloud.google.com"
links:
  official_site: "https://cloud.google.com"
  documentation: "https://cloud.google.com/docs"
  repository: null
  changelog: null
  pricing: "https://cloud.google.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary cloud billed by usage per service; current prices belong on official Google Cloud pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Usage-based per service; representative Cloud Storage unit pricing: regional Standard storage $0.000027397 per GiB-hour, dual-region Standard storage $0.022 per GB per month per underlying region SKU.'
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted cloud continuously updated; no single product version."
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
    - statement: "You need Google Cloud compute, managed Kubernetes (GKE), storage, data, or AI services with gcloud/SDK automation."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You require a fully self-hosted deployment or want to avoid a single hyperscaler's APIs and IAM model entirely."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Strong managed data/AI and Kubernetes tooling, traded against Google-specific APIs, IAM complexity, and usage pricing."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Terraform/OpenTofu provision Google Cloud resources through the Google provider."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:aws"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Google Cloud and AWS are both hyperscale public clouds spanning compute, storage, data, and AI services."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Managed Kubernetes runs on Google Cloud through Google Kubernetes Engine."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gcp_credentials", "outbound_network"]
  trust_notes: "Use Workload Identity Federation or short-lived service-account keys in CI, scope roles per project, and never commit key files; audit bindings regularly."
evidence:
  - id: "ev-001"
    claim: "Official Google Cloud site describes Google Cloud Platform services; specific current pricing is not pinned in this entry."
    source_url: "https://cloud.google.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Google Cloud documentation covers gcloud, client libraries, and the REST/gRPC APIs for operating cloud resources."
    source_url: "https://cloud.google.com/docs"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Google Cloud pricing overview indexes pricing across Google Cloud services."
    source_url: "https://cloud.google.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:gcp: pricing.tiers (source: https://cloud.google.com/storage/pricing).'
    source_url: https://cloud.google.com/storage/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current prices, commitments, and regional availability differ per service and change over time; check official Google Cloud pricing before budgeting."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST", "gRPC", "CLI (gcloud)"]
  auth_methods: ["oauth2", "service_account", "sso"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Open protocols (PostgreSQL, Kubernetes, OIDC) ease exit; Google APIs, IAM bindings, and managed-service glue need migration work"
---

# Google Cloud Platform

## Overview
Google Cloud Platform (GCP) is Google's proprietary global cloud spanning compute (including GKE), serverless, storage, databases, messaging, and AI/ML services. Workloads are operated through the `gcloud` CLI, client libraries, and REST/gRPC APIs secured by Google accounts, service accounts, and workload identity. Individual service prices are not pinned here.

## When to use
- You need Google Cloud compute, managed Kubernetes (GKE), storage, data, or AI services with gcloud/SDK automation.

## When to avoid
- You require a fully self-hosted deployment or want to avoid a single hyperscaler's APIs and IAM model entirely.

## Installation and setup
The Google Cloud SDK installer adds `gcloud`; run `gcloud auth login` (or application-default credentials) before calling APIs.

```bash
curl https://sdk.cloud.google.com | bash
exec -l $SHELL
gcloud init
```

## Configuration and usage
Select the project explicitly in automation and use application-default credentials rather than exported key files:

```bash
gcloud auth list
gcloud config set project my-project
gcloud compute instances list
```

## Limitations and trade-offs
- IAM and project/folder inheritance can grant more than intended; review role bindings continuously.
- Per-service usage pricing (requests, egress, storage classes) needs cost tagging and alerts.

## Security and trust
- Prefer Workload Identity Federation for CI and short-lived credentials; avoid downloadable service-account keys where possible.
- Scope IAM roles per project/service and audit effective permissions before production exposure.

## Version notes
- Google Cloud is a continuously updated hosted cloud (`unversioned`); the gcloud SDK and each service API version independently.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Google Cloud site describes Google Cloud Platform services; specific current pricing is not pinned in this entry. | cloud.google.com | 2026-12-11 |
| `ev-002` | Official Google Cloud documentation covers gcloud, client libraries, and the REST/gRPC APIs for operating cloud resources. | cloud.google.com | 2026-12-11 |

**Unknowns:** Exact current prices, commitments, and regional availability differ per service and change over time; check official Google Cloud pricing before budgeting.
