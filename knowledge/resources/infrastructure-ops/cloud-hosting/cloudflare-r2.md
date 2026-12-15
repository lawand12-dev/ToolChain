---
schema_version: 2.0.0
id: tech:cloudflare-r2
record_revision: 2
kind: cloud_service
name: Cloudflare R2
aliases:
  - R2 Object Storage
summary: S3-compatible distributed object storage with zero egress bandwidth fees, integrated natively with Cloudflare Workers and global CDN caching.
primary_category: infrastructure-ops
subcategory: cloud-hosting
tags:
  - managed-saas
  - free-tier
  - object-storage
  - edge-compatible
  - serverless
  - api-first
maintainer:
  name: Cloudflare, Inc.
  type: company
  url: https://www.cloudflare.com
links:
  official_site: https://www.cloudflare.com/developer-platform/products/r2/
  documentation: https://developers.cloudflare.com/r2/
  repository: null
  changelog: https://developers.cloudflare.com/r2/platform/changelog/
  pricing: https://developers.cloudflare.com/r2/pricing/
  security_advisories: https://www.cloudflare.com/disclosure/
license:
  spdx: Proprietary
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: usage_based
  summary: Per-GB storage and Class A/B operation billing with $0 egress fees and a documented monthly free tier (10 GB storage).
  status: verified
  evidence_ids:
    - ev-002
    - ev-005
  tiers:
    - name: Free tier
      price_usd_month: 0
      summary: Free tier includes 10 GB-month storage, 1M Class A and 10M Class B operations monthly, Standard storage only.
    - name: Standard
      price_usd_month: null
      summary: Usage-based at $0.015 per GB-month for existing subscriptions and $0.0185 for new subscriptions from Jan 2027, with free egress.
    - name: Infrequent Access
      price_usd_month: null
      summary: Usage-based at $0.01 per GB-month plus retrieval charges and higher operation rates, no free tier.
platforms:
  - cloud
  - edge
languages:
  - TypeScript
  - JavaScript
  - Python
  - Go
  - Rust
software_status:
  state: active
  replaced_by: null
  note: Production S3-compatible object store with zero egress fees, presigned URLs, and Workers bindings.
verification:
  status: verified
  last_verified_at: 2026-12-15
  review_interval_days: 120
versions:
  scheme: rolling
  latest_stable: GA
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: You serve media, build artifacts, datasets, or user uploads where AWS S3 egress fees would dominate infrastructure costs.
      evidence_ids:
        - ev-002
    - statement: You want standard S3 SDK compatibility (`@aws-sdk/client-s3`) plus direct zero-latency bindings inside Cloudflare Workers.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You require AWS-specific features like S3 Glacier Deep Archive tiers, S3 Object Lambda, or strict single-VPC AWS PrivateLink isolation.
      evidence_ids:
        - ev-001
    - statement: You need an on-premises self-hosted S3 store inside your own data center (consider MinIO or Garage).
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Eliminates egress fees, but implements a pragmatic subset of the S3 API rather than every legacy AWS S3 feature.
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:cloudflare-workers
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Native R2 bucket binding inside Workers with zero S3 signing overhead.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:opentofu
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: OpenTofu's official Cloudflare provider provisions R2 buckets alongside Workers and KV, making R2 bucket infrastructure IaC-managed.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:supabase
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Supabase Storage provides S3-compatible object storage bundled with its Postgres/auth BaaS; R2 is standalone S3-compatible storage with zero egress fees, making them alternatives for user-upload storage.
    status: verified
    evidence_ids:
      - ev-001
      - ev-006
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
    - network_access
    - api_secret_key
  trust_notes: Scope R2 API tokens to individual buckets with minimum read/write permissions and issue short-lived presigned URLs for browser uploads.
evidence:
  - id: ev-001
    claim: Cloudflare R2 provides S3-compatible object storage, presigned URLs, and native Cloudflare Workers bindings.
    source_url: https://developers.cloudflare.com/r2/
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: 2026-12-01
  - id: ev-002
    claim: Cloudflare R2 pricing charges for storage and Class A/B operations with zero egress bandwidth fees and a monthly free tier.
    source_url: https://developers.cloudflare.com/r2/pricing/
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: 2026-12-01
  - id: ev-003
    claim: Official changelog or releases page for Cloudflare R2 lists versioned releases and changes.
    source_url: https://developers.cloudflare.com/r2/platform/changelog/
    source_tier: tier1_official_primary
    version_scope: GA
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official site for Cloudflare R2 describes the product, its features, and intended use.
    source_url: https://www.cloudflare.com/developer-platform/products/r2/
    source_tier: tier1_official_primary
    version_scope: GA
    observed_at: 2026-12-11
  - id: ev-005
    claim: Official Cloudflare R2 pricing page lists the free tier allowance and per-GB-month Standard and Infrequent Access rates with free egress.
    source_url: https://developers.cloudflare.com/r2/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: 2026-12-11
  - id: ev-006
    claim: Official Supabase Storage documentation describes an S3-compatible storage service for managing files and user uploads.
    source_url: https://supabase.com/docs/guides/storage
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: 2026-12-11
unknowns:
  - Exact Infrequent Access storage minimums and Class A/B operation rates are subject to pricing page updates.
spec:
  service_model: iaas
  self_hostable: false
  api_styles:
    - S3 REST
    - Workers Binding
  auth_methods:
    - s3_sigv4
    - api_token
  free_tier_limits: 10 GB-month storage, 1M Class A ops, 10M Class B ops per month, $0 egress
  data_portability: High portability via standard S3 APIs and zero egress fees when migrating out
---

# Cloudflare R2

## Overview
Cloudflare R2 is a globally accessible, S3-compatible object storage service designed to eliminate cloud egress fees. Applications can access buckets via standard AWS S3 SDKs (`@aws-sdk/client-s3`, `boto3`) or directly through native bindings in Cloudflare Workers.

## When to use
- Public assets, AI datasets, video/audio files, SaaS user uploads, and release artifacts where download egress costs are significant.
- Multi-cloud architectures that want S3 portability without paying high outbound bandwidth fees to move data between providers.

## When to avoid
- Workloads heavily dependent on AWS-specific S3 features such as Glacier cold archive classes, S3 Select, or AWS IAM cross-account bucket policies.
- Self-hosted air-gapped networks requiring local disk storage.

## Installation and setup
```bash
npm install @aws-sdk/client-s3
npx wrangler r2 bucket create my-app-uploads
```

## Configuration and usage
```ts
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

const r2 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.CF_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
  },
});
```

## Limitations and trade-offs
- Does not implement every S3 sub-API (for example, legacy ACLs or Glacier archival tiers); verify S3 compatibility notes before migrating complex buckets.
- High-frequency small-file writes can accumulate Class A operation charges even though egress is free.

## Security and trust
- Disable public `r2.dev` development URLs in production; serve public buckets behind a custom domain with Cloudflare WAF/rate limiting, and keep private buckets behind short-lived presigned URLs.

## Version notes
- Generally Available managed service (verified 2026-12-01 via Cloudflare R2 docs).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | S3-compatible API, presigned URLs, Workers bindings | Cloudflare R2 docs | 2026-12-01 |
| `ev-002` | Zero egress fees and 10 GB monthly free tier | Cloudflare R2 pricing | 2026-12-01 |
| `ev-003` | Releases and changelog | Official changelog | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Exact Infrequent Access storage minimums and Class A/B operation rates are subject to pricing page updates.
