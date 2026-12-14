---
schema_version: "2.0.0"
id: tech:s3-vectors
record_revision: 1
kind: cloud_service
name: "Amazon S3 Vectors"
aliases: ["S3 Vectors"]
summary: "Managed vector search in Amazon S3 storing embeddings in vector buckets with filtered approximate nearest-neighbor queries."
primary_category: data-systems
subcategory: vector-databases
tags: ["vector-search", "embeddings", "managed-saas", "serverless", "object-storage", "rag"]
maintainer:
  name: "Amazon Web Services"
  type: company
  url: "https://aws.amazon.com"
links:
  official_site: "https://aws.amazon.com/s3/features/vectors/"
  documentation: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/vector-buckets.html"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Amazon S3 Vectors is a paid AWS service billed by usage; pricing tiers and quotas were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Usage-based: storage /bin/bash.06/GB/month, PUT /bin/bash.20/GB, queries .50/MM plus /bin/bash.004-/bin/bash.0004/TB processed by vector tier and /bin/bash.01/GB returned.'
platforms: ["cloud"]
languages: ["Python", "REST API"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "Retrieval applications want vectors stored alongside S3 objects with managed filtered vector search and no cluster to run.", evidence_ids: ["ev-002"]}
    - {statement: "Teams already on AWS need vector buckets integrated with IAM, VPC, and S3 data architecture.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require self-hosted deployment, on-premises data residency outside AWS regions, or a fully open-source vector engine.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Native S3 integration simplifies operations, at the cost of AWS-only placement and service-specific APIs.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:turbopuffer, relation: alternative_to, status: conditional, conditions: "Both are managed vector search services; S3 Vectors stores vectors in AWS S3 vector buckets while Turbopuffer is a standalone serverless service.", evidence_ids: ["ev-002"]}
  - {target_id: tech:pinecone, relation: alternative_to, status: conditional, conditions: "Both are managed vector databases; S3 Vectors integrates with S3 and IAM while Pinecone is a dedicated hosted vector service.", evidence_ids: ["ev-002"]}
  - {target_id: tech:qdrant, relation: alternative_to, status: conditional, conditions: "Both perform filtered vector search; S3 Vectors is AWS-managed storage while Qdrant can be self-hosted.", evidence_ids: ["ev-002"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Scope IAM vector-bucket policies per application, keep keys and credentials server-side, and treat stored embeddings as sensitive application data."
lock_in:
  level: high
  notes: "Managed vector buckets, indexes, and AWS APIs create significant vendor lock-in despite portable embeddings."
evidence:
  - {id: ev-001, claim: "AWS publishes Amazon S3 Vectors as a managed vector storage and search feature for Amazon S3.", source_url: "https://aws.amazon.com/s3/features/vectors/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Amazon S3 documentation covers vector buckets, indexes, and query APIs for S3 Vectors.", source_url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/vector-buckets.html", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:s3-vectors: license.spdx (source: https://aws.amazon.com/s3/features/vectors/).'
    source_url: https://aws.amazon.com/s3/features/vectors/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:s3-vectors: pricing.tiers (source: https://aws.amazon.com/s3/pricing/).'
    source_url: https://aws.amazon.com/s3/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "S3 Vectors regional availability, pricing tiers, and quotas were not verified in this record."
spec:
  service_model: "serverless"
  self_hostable: false
  api_styles: ["AWS API", "SDKs"]
  auth_methods: ["IAM"]
---

# Amazon S3 Vectors

## Overview
Amazon S3 Vectors adds native vector storage and search to Amazon S3. Embeddings live in vector buckets organized into indexes, queries combine similarity ranking with metadata filters, and AWS manages scaling and durability behind the S3 APIs.

## When to use
- Retrieval applications want vectors stored alongside S3 objects with managed filtered vector search and no cluster to run.
- Teams already on AWS need vector buckets integrated with IAM, VPC, and S3 data architecture.

## When to avoid
- You require self-hosted deployment, on-premises data residency outside AWS regions, or a fully open-source vector engine.

## Installation and setup
```bash
pip install boto3
```

## Configuration and usage
```python
import boto3
s3vectors = boto3.client('s3vectors', region_name='us-east-1')
s3vectors.put_vectors(bucketName='docs', indexName='kb', vectors=[{'key': 'doc-1', 'data': {'float32': [0.1, 0.2]}}])
print(s3vectors.query_vectors(bucketName='docs', indexName='kb', queryVector={'float32': [0.1, 0.2]}, topK=5))
```

## Limitations and trade-offs
- Native S3 integration simplifies operations, at the cost of AWS-only placement and service-specific APIs.
- Vector-bucket and index design drive cost and latency, and data residency follows AWS region availability.

## Security and trust
- Scope IAM vector-bucket policies per application, keep keys and credentials server-side, and treat stored embeddings as sensitive application data.
- Scope cloud credentials narrowly and audit access logs for the hosted account.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. S3 Vectors regional availability, pricing tiers, and quotas were not verified in this record.
