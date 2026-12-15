---
schema_version: "2.0.0"
id: tech:consul
record_revision: 2
kind: developer_tool
name: "HashiCorp Consul"
aliases: ["Consul"]
summary: "Service mesh and service discovery system providing health-checked registration, DNS and API lookup, and Raft-backed key-value storage."
primary_category: data-systems
subcategory: caching-kv
tags: ["distributed-systems", "source-available", "self-hosted", "api-first", "observability"]
maintainer:
  name: "HashiCorp"
  type: company
  url: "https://www.hashicorp.com"
external_ids:
  github_repo: hashicorp/consul
links:
  official_site: "https://www.consul.io/"
  documentation: "https://developer.hashicorp.com/consul/docs"
  repository: "https://github.com/hashicorp/consul"
license:
  spdx: "BUSL-1.1"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Consul Community Edition is source-available under BUSL-1.1; enterprise features are commercially licensed."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Go", "HCL"]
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
  latest_stable: "2.1.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2020-06-10'
      eol_at: '2026-10-31'
    - major: '2'
      status: current
      released_at: '2026-05-24'
fit:
  use_when:
    - {statement: "Services need health-aware discovery through DNS or API without hardcoding endpoints.", evidence_ids: ["ev-002"]}
    - {statement: "Teams want a Raft-replicated KV store for service configuration with blocking watches.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You only need a simple embedded key-value store, or you require a fully OSI open-source license with no edition review.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Discovery, health checks, ACLs, and mesh features come together, but operating Consul servers and agents is a platform responsibility.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:etcd, relation: alternative_to, status: conditional, conditions: "Both provide distributed coordination and KV storage; Consul centers on service discovery and health checks while etcd centers on consistent metadata watches.", evidence_ids: ["ev-002"]}
  - {target_id: tech:envoy, relation: works_with, status: conditional, conditions: "Consul Connect commonly runs Envoy sidecar proxies for service-to-service traffic in a Consul service mesh.", evidence_ids: ["ev-002"]}
  - target_id: "tech:kubernetes"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Consul deploys to Kubernetes, syncs services between Consul and Kubernetes, and runs Consul Service Mesh on Kubernetes."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Enable ACL tokens and TLS on agents and servers; registration and KV write access must be scoped per service team."
lock_in:
  level: medium
  notes: "Source-available engine with HashiCorp-specific service definitions, Connect, and enterprise features across editions."
evidence:
  - {id: ev-001, claim: "Consul GitHub repository publishes Consul source under the BUSL-1.1 license for the community edition.", source_url: "https://github.com/hashicorp/consul", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Consul documentation covers service registration, health checks, DNS discovery, Raft KV, and Connect.", source_url: "https://developer.hashicorp.com/consul/docs", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official hashicorp/consul release v2.1.1 confirms latest stable version 2.1.1.", source_url: "https://github.com/hashicorp/consul/releases/tag/v2.1.1", source_tier: "tier1_official_primary", version_scope: "2.1.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official hashicorp/consul releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/hashicorp/consul/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official hashicorp/consul releases page publishes Consul releases used for tracked majors."
    source_url: "https://github.com/hashicorp/consul/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Consul documentation describes Consul on Kubernetes: deploying Consul to Kubernetes, service sync, and Consul Service Mesh integrations."
    source_url: "https://developer.hashicorp.com/consul/docs/k8s"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Consul enterprise edition feature boundaries and pricing were not verified in this record."
spec:
  interface: "daemon"
  install_methods: ["tarball download", "Docker", "Kubernetes"]
  primary_workflows: ["Register services with health checks", "Discover services via DNS or API", "Store configuration in Raft-backed KV"]
---

# HashiCorp Consul

## Overview
HashiCorp Consul is a service networking system whose agents run beside workloads and register services with health checks. Clients discover instances through DNS or HTTP, while servers maintain a Raft-replicated catalog and key-value store for configuration and coordination.

## When to use
- Services need health-aware discovery through DNS or API without hardcoding endpoints.
- Teams want a Raft-replicated KV store for service configuration with blocking watches.

## When to avoid
- You only need a simple embedded key-value store, or you require a fully OSI open-source license with no edition review.

## Installation and setup
```bash
docker run -d --name consul -p 8500:8500 hashicorp/consul agent -server -bootstrap-expect=1 -ui -client=0.0.0.0
```

## Configuration and usage
```json
{
  "service": {
    "name": "api",
    "port": 8080,
    "check": { "http": "http://localhost:8080/healthz", "interval": "10s" }
  }
}
```

## Limitations and trade-offs
- Discovery, health checks, ACLs, and mesh features come together, but operating Consul servers and agents is a platform responsibility.
- Server quorum, ACL policy design, and agent placement across failure domains are ongoing operational work.

## Security and trust
- Enable ACL tokens and TLS on agents and servers; registration and KV write access must be scoped per service team.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Consul enterprise edition feature boundaries and pricing were not verified in this record.
