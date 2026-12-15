---
schema_version: "2.0.0"
id: tech:vald
record_revision: 2
kind: database_engine
name: "Vald"
aliases: []
summary: "High-speed distributed vector search engine built for large-scale approximate nearest neighbor retrieval on Kubernetes and cloud infrastructure."
primary_category: data-systems
subcategory: vector-databases
tags: ["vector-search", "embeddings", "distributed-systems", "open-source", "self-hosted", "kubernetes"]
maintainer:
  name: "Vdaas contributors"
  type: community
  url: "https://vald.vdaas.org"
external_ids:
  github_repo: vdaas/vald
links:
  official_site: "https://vald.vdaas.org/"
  documentation: "https://vald.vdaas.org/docs/"
  repository: "https://github.com/vdaas/vald"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Vald is Apache-2.0 open source and intended to be self-hosted; managed offerings are billed by their providers."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Go", "Python", "Java"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "1.8.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2020-01-30"
    - major: '1'
      status: current
      released_at: "2021-02-02"
fit:
  use_when:
    - {statement: "Large-scale similarity search needs a distributed ANN engine with horizontal scaling on Kubernetes.", evidence_ids: ["ev-002"]}
    - {statement: "Your platform wants an Apache-2.0 vector engine operable as agents, indexes, and caches.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a simple embedded vector library for a single process or a fully managed vector SaaS.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Vald splits agents, indexers, and caches across services, so operating it is heavier than a single-binary vector store.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:milvus, relation: alternative_to, status: conditional, conditions: "Both are distributed vector databases; Vald is Go-based with agent and indexer components while Milvus uses a different architecture.", evidence_ids: ["ev-002"]}
  - {target_id: tech:qdrant, relation: alternative_to, status: conditional, conditions: "Both serve ANN retrieval; Vald targets Kubernetes-native high-throughput clusters while Qdrant also runs as a simple binary.", evidence_ids: ["ev-002"]}
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Vald can be deployed in a Kubernetes cluster per the official Vald tutorial."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage", "kubernetes_api"]
  trust_notes: "Restrict gRPC and operator endpoints with network policy and mTLS; Vald clusters must not be exposed unauthenticated."
lock_in:
  level: low
  notes: "Apache-2.0 engine with standard clients; index and cluster configuration is Vald-specific but vectors remain exportable."
evidence:
  - {id: ev-001, claim: "Vald GitHub repository publishes the vector search engine under the Apache License 2.0.", source_url: "https://github.com/vdaas/vald", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Vald documentation covers agents, indexers, caches, and distributed vector search deployment.", source_url: "https://vald.vdaas.org/docs/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official vdaas/vald release tag v1.8.1 confirms latest stable version 1.8.1.", source_url: "https://github.com/vdaas/vald/releases/tag/v1.8.1", source_tier: "tier1_official_primary", version_scope: "1.8.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official vdaas/vald releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/vdaas/vald/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Vald tutorial states you can deploy Vald in your Kubernetes cluster and run Vald with sample code."
    source_url: "https://vald.vdaas.org/docs/tutorial/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Vald managed cloud offerings, pricing, and supported Kubernetes versions were not verified in this record."
spec:
  data_model: "vector_index_distributed"
  query_languages: ["gRPC API", "REST API"]
  acid_support: false
  deployment_modes: ["self_hosted", "distributed"]
---

# Vald

## Overview
Vald is a distributed vector search engine designed for large-scale approximate nearest neighbor retrieval. It separates query agents, indexers, and caches so indexes can scale across a cluster, commonly on Kubernetes, and exposes gRPC and REST APIs.

## When to use
- Large-scale similarity search needs a distributed ANN engine with horizontal scaling on Kubernetes.
- Your platform wants an Apache-2.0 vector engine operable as agents, indexes, and caches.

## When to avoid
- You need a simple embedded vector library for a single process or a fully managed vector SaaS.

## Installation and setup
```bash
helm repo add vdaas https://vdaas.github.io/vald/
helm install vald vdaas/vald --namespace vald --create-namespace
```

## Configuration and usage
```python
import vald_client

client = vald_client.ValdClient("localhost", 8081)
client.insert("ids", [(1, [0.1, 0.2, 0.3]), (2, [0.9, 0.8, 0.7])])
print(client.search("ids", [0.1, 0.2, 0.3], num=2))
```

## Limitations and trade-offs
- Vald splits agents, indexers, and caches across services, so operating it is heavier than a single-binary vector store.
- Recall depends on index settings and cache sizing; benchmark with production query distributions.

## Security and trust
- Restrict gRPC and operator endpoints with network policy and mTLS; Vald clusters must not be exposed unauthenticated.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Vald managed cloud offerings, pricing, and supported Kubernetes versions were not verified in this record.
