---
schema_version: "2.0.0"
id: "tech:gcs"
record_revision: 2
kind: "cloud_service"
name: "Google Cloud Storage"
aliases: ["GCS", "Google Cloud Storage (GCS)"]
summary: "Google Cloud object storage for durable buckets with storage classes, lifecycle policies and REST APIs, accessed through gcloud, client libraries and signed URLs."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "object-storage", "api-first", "distributed-systems"]
maintainer: {name: "Google Cloud", type: "company", url: "https://cloud.google.com/storage"}
external_ids: {}
links: {official_site: "https://cloud.google.com/storage", documentation: "https://cloud.google.com/storage/docs", repository: null, changelog: null, pricing: "https://cloud.google.com/storage/pricing", security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Pay-per-use storage, request and egress pricing varies by class and region; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Trial Tier
      price_usd_month: null
      summary: 30-day introductory trial; the Object Management Fee is waived for objects in scope, but other feature charges continue to apply; defaults to Standard Tier after 30 days.
    - name: Standard Tier
      price_usd_month: null
      summary: 'Usage-based: $2.5 per million objects per month; applies to objects in the specified Organization, Folder, or Project. Charges are amortized daily and apply to objects existing more than 24 hours; removing a bucket within 30 days incurs an '
platforms: ["cloud"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Rolling Google Cloud service; buckets have a chosen location and storage class, managed through APIs and IAM."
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
    - {statement: "You store files, backups, media or data-lake objects in buckets and access them through Google Cloud APIs or client libraries.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You need storage classes with lifecycle automation, retention policies or signed URLs for temporary access.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need POSIX file semantics, low-latency random-access file I/O or a database over the objects.", evidence_ids: ["ev-001"]}
    - {statement: "You cannot accept bucket-location pinning or Google egress pricing for your placement requirements.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Durable global object storage with lifecycle automation traded against request/egress costs and IAM policy complexity.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:gcp", relation: "works_with", status: "verified", conditions: "GCS is a Google Cloud service integrated with IAM, service accounts and gcloud/client libraries.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:cloudflare-r2", relation: "alternative_to", status: "conditional", conditions: "Both are managed object stores; R2 exposes an S3-compatible API, GCS uses Google Cloud APIs and IAM.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:amazon-s3", relation: "alternative_to", status: "conditional", conditions: "Amazon S3 is AWS's object storage service, the main alternative platform and API to Google Cloud Storage.", evidence_ids: ["ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["google_cloud_credentials", "outbound_https"]
  trust_notes: "Enforce uniform bucket-level access, grant least-privilege IAM roles, and prefer short-lived signed URLs over public objects."
evidence:
  - {id: "ev-001", claim: "Official Cloud Storage documentation covers buckets, objects, storage classes, lifecycle policies, IAM and signed URLs.", source_url: "https://cloud.google.com/storage/docs", source_tier: "tier1_official_primary", version_scope: "rolling", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Google Cloud Storage product page describes object storage for data lakes, backups, archives and serving content.", source_url: "https://cloud.google.com/storage", source_tier: "tier1_official_primary", version_scope: "rolling", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Google Cloud Storage pricing page lists usage-based object storage prices under Google Cloud proprietary terms."
    source_url: "https://cloud.google.com/storage/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: versions.scheme set to unversioned; no product version numbering found (source: https://docs.cloud.google.com/storage/docs/release-notes). Cloud Storage release notes are dated feature/deprecation entries: ''January 30, 2026 Object chan…'
    source_url: https://docs.cloud.google.com/storage/docs/release-notes
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Latest stable release is not pinned for this rolling Google Cloud service (null); client library versions are pinned in your code instead."
  - "Exact storage, request and egress prices by class and region were not pinned; confirm them on the live pricing page before budgeting."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST (JSON and XML APIs)", "gcloud CLI", "client libraries"]
  auth_methods: ["Google OAuth2", "service account credentials", "signed URLs"]
  regions_summary: "Google Cloud regions and dual/multi-region bucket locations worldwide"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Moderate-high through standard object formats and gsutil/gcloud transfers; IAM, lifecycle and location settings are Google-specific."
---

# Google Cloud Storage

## Overview
Google Cloud Storage (GCS) is Google's object storage service: data lives as objects in buckets located in a chosen region or multi-region, across storage classes from hot to archive. You manage it through REST APIs, the gcloud CLI and client libraries, with IAM controlling access and lifecycle policies automating transitions and deletions. Like other object stores it is key-based storage, not a file system.

## When to use
- You store files, backups, media or data-lake objects in buckets and access them through Google Cloud APIs or client libraries.
- You need storage classes with lifecycle automation, retention policies or signed URLs for temporary access.

## When to avoid
- You need POSIX file semantics, low-latency random-access file I/O or a database over the objects.
- You cannot accept bucket-location pinning or Google egress pricing for your placement requirements.

## Installation and setup
GCS is hosted; install and authenticate the Google Cloud CLI, then create a bucket in your chosen location:

```bash
gcloud auth login
gcloud storage buckets create gs://my-app-data --location=eu-west1 --uniform-bucket-level-access
gcloud storage cp ./build/report.pdf gs://my-app-data/reports/report.pdf
```

Run `gcloud config set project YOUR_PROJECT` first if you use multiple projects.

## Configuration and usage
List bucket contents and create a short-lived signed URL instead of making objects public:

```bash
gcloud storage ls gs://my-app-data/reports/
gcloud storage objects describe gs://my-app-data/reports/report.pdf
```

Grant access with IAM roles scoped to the bucket (for example `roles/storage.objectViewer` on a specific service account), and enable lifecycle rules for ageing objects.

## Limitations and trade-offs
- Durable global object storage with lifecycle automation traded against request/egress costs and IAM policy complexity.
- Cold storage classes carry retrieval fees and minimum durations that lifecycle designs must respect.
- Bucket location is fixed at creation for regional buckets; moving data means copying across locations.

## Security and trust
- Enforce uniform bucket-level access and keep public access off unless an object truly must be world-readable.
- Grant least-privilege IAM roles to service accounts; never download long-lived service-account keys where workload identity will do.
- Use short-lived signed URLs for temporary sharing and audit bucket IAM changes.

## Version notes
- GCS is a rolling Google Cloud service with no pinned latest_stable in this record (null per policy); pin client library versions in your code.
- Re-check storage, request and egress prices per class and location on the live Google Cloud pricing page.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Buckets, classes, lifecycle, IAM, signed URLs | cloud.google.com/storage/docs | 2026-12-11 |
| `ev-002` | Official Google Cloud Storage product overview | cloud.google.com/storage | 2026-12-11 |

**Unknowns:** Latest stable release is not pinned for this rolling Google Cloud service (null); client library versions are pinned in your code instead. Exact storage, request and egress prices by class and region were not pinned; confirm them on the live pricing page before budgeting.
