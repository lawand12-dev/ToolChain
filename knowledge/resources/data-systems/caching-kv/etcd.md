---
schema_version: "2.0.0"
id: tech:etcd
record_revision: 1
kind: database_engine
name: "etcd"
summary: "Distributed reliable key-value store providing strongly consistent configuration, service discovery, and leader election via Raft consensus."
primary_category: data-systems
subcategory: caching-kv
tags: ["distributed-systems", "open-source", "self-hosted", "api-first"]
maintainer:
  name: "etcd project"
  type: foundation
  url: "https://etcd.io"
external_ids:
  github_repo: etcd-io/etcd
links:
  official_site: "https://etcd.io"
  documentation: "https://etcd.io/docs/"
  repository: "https://github.com/etcd-io/etcd"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "etcd is Apache-2.0 open source; managed etcd offerings are billed by their providers."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Go"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "3.7.4"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2013-08-19'
    - major: '2'
      status: unknown
      released_at: '2015-01-28'
    - major: '3'
      status: current
      released_at: '2016-06-30'
fit:
  use_when:
    - {statement: "Control-plane systems need consistent configuration, locks, and leader election across nodes.", evidence_ids: ["ev-002"]}
    - {statement: "You need a small replicated key-value store with watches for configuration changes.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload needs general-purpose caching, queues, or pub/sub rather than coordination metadata.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "etcd is sized for metadata, not application datasets; large values and churn hurt operability.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Enable client-certificate authentication and TLS between members; anyone with write access can alter cluster configuration."
lock_in:
  level: low
  notes: "Apache-2.0 and a simple key-value model keep migration straightforward."
evidence:
  - {id: ev-001, claim: "etcd GitHub repository publishes the distributed key-value store under the Apache License 2.0.", source_url: "https://github.com/etcd-io/etcd", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official etcd documentation describes Raft consensus, watches, leases, and client APIs for coordination.", source_url: "https://etcd.io/docs/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms etcd-io/etcd latest stable version 3.7.4 (accessed 2026-12-12).","source_url":"https://github.com/etcd-io/etcd/releases/tag/v3.7.4","source_tier":"tier2_registry_advisory","version_scope":"3.7.4","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:etcd: versions.tracked_majors (source: https://github.com/etcd-io/etcd/releases).'
    source_url: https://github.com/etcd-io/etcd/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:kubernetes for tech:etcd: etcd README: "etcd is frequently teamed with applications such as Kubernetes" in critical deployment scenarios. (source:…'
    source_url: https://raw.githubusercontent.com/etcd-io/etcd/main/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/etcd-io/etcd/releases?per_page=100&page=1). github releases etcd-io/etcd: major 0 last tag v0.4.9 published 2015-03-31; major 3 first tag v3.0.…'
    source_url: https://api.github.com/repos/etcd-io/etcd/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Managed etcd service offerings and pricing were not verified in this record."
spec:
  data_model: "key_value_coordination"
  query_languages: ["gRPC API", "REST API"]
  acid_support: false
  deployment_modes: ["self_hosted", "distributed"]
relationships:
  - target_id: tech:kubernetes
    relation: works_with
    status: verified
    evidence_ids: ["ev-005"]
---

# etcd

## Overview
etcd is a distributed key-value store that provides strongly consistent data for configuration management, service discovery, and leader election. A Raft-replicated cluster keeps writes consistent across members.

## When to use
- Control-plane systems need consistent configuration, locks, and leader election across nodes.
- You need a small replicated key-value store with watches for configuration changes.

## When to avoid
- Your workload needs general-purpose caching, queues, or pub/sub rather than coordination metadata.

## Installation and setup
```bash
docker run -p 2379:2379 gcr.io/etcd-development/etcd:latest \
  /usr/local/bin/etcd \
  --advertise-client-urls http://127.0.0.1:2379 \
  --listen-client-urls http://127.0.0.1:2379
```

## Configuration and usage
```bash
ETCDCTL_API=3 etcdctl --endpoints=127.0.0.1:2379 put /app/config/feature on
ETCDCTL_API=3 etcdctl --endpoints=127.0.0.1:2379 get /app/config/feature
```

## Limitations and trade-offs
- etcd is sized for metadata, not application datasets; large values and churn hurt operability.
- Cluster quorum and disk latency directly affect write availability; run odd member counts on reliable disks.

## Security and trust
- Enable client-certificate authentication and TLS between members; anyone with write access can alter cluster configuration.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official docs | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Managed etcd service offerings and pricing were not verified in this record.
