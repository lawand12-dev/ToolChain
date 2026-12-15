---
schema_version: "2.0.0"
id: tech:zookeeper
record_revision: 2
kind: developer_tool
name: "Apache ZooKeeper"
aliases: ["ZooKeeper"]
summary: "Centralized coordination service providing hierarchical znodes, leader election, configuration distribution, and distributed locking guarantees."
primary_category: data-systems
subcategory: caching-kv
tags: ["distributed-systems", "open-source", "self-hosted", "java"]
maintainer:
  name: "Apache Software Foundation"
  type: foundation
  url: "https://zookeeper.apache.org"
external_ids:
  github_repo: apache/zookeeper
links:
  official_site: "https://zookeeper.apache.org/"
  documentation: "https://zookeeper.apache.org/doc/current/"
  repository: "https://github.com/apache/zookeeper"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache ZooKeeper is Apache-2.0 open source; hosted deployments are operated by their providers."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Java"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 3.9.7
  lts: null
  tracked_majors:
    - major: "3"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "Distributed systems need leader election, membership, and configuration coordination with strong ordering guarantees.", evidence_ids: ["ev-002"]}
    - {statement: "Existing Kafka or Hadoop-era clusters still coordinate through a ZooKeeper ensemble.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are building new coordination and would prefer an embedded Raft store such as etcd or Consul.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "ZooKeeper's ephemeral and sequential znodes are powerful recipes, but ensemble operations and session semantics need specialist care.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:etcd, relation: alternative_to, status: conditional, conditions: "Both coordinate distributed systems; ZooKeeper uses znode recipes and sessions while etcd exposes a Raft-backed KV API with watches.", evidence_ids: ["ev-002"]}
  - {target_id: tech:kafka, relation: works_with, status: conditional, conditions: "Kafka historically used ZooKeeper for broker coordination and controller election in ZooKeeper-mode clusters.", evidence_ids: ["ev-002"]}
  - {target_id: tech:consul, relation: alternative_to, status: conditional, conditions: "Both coordinate distributed services; ZooKeeper uses znodes and sessions while Consul exposes a service registry with health checks.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Restrict client and quorum ports to the cluster network, enable authentication and TLS, and treat znode writes as privileged operations."
lock_in:
  level: low
  notes: "Apache-2.0 coordination service with a stable znode API; recipes for locks and elections are portable patterns."
evidence:
  - {id: ev-001, claim: "Apache ZooKeeper GitHub repository publishes ZooKeeper under the Apache License 2.0.", source_url: "https://github.com/apache/zookeeper", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official ZooKeeper documentation covers ensembles, znodes, sessions, watches, and coordination recipes.", source_url: "https://zookeeper.apache.org/doc/current/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official apache/zookeeper release release-3.9.7 publishes ZooKeeper 3.9.7."
    source_url: "https://github.com/apache/zookeeper/releases/tag/release-3.9.7"
    source_tier: "tier1_official_primary"
    version_scope: "3.9.7"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "ZooKeeper operational guidance for modern deployments and managed offerings was not verified in this record."
spec:
  interface: "daemon"
  install_methods: ["tarball download", "Docker", "Kubernetes"]
  primary_workflows: ["Leader election with ephemeral znodes", "Configuration coordination and watches", "Distributed locks and barriers"]
---

# Apache ZooKeeper

## Overview
Apache ZooKeeper is a centralized coordination service built around a replicated hierarchical data tree of znodes. Clients hold sessions, create ephemeral and sequential nodes, and receive watches, forming the primitives for leader election, locking, and configuration distribution in distributed systems.

## When to use
- Distributed systems need leader election, membership, and configuration coordination with strong ordering guarantees.
- Existing Kafka or Hadoop-era clusters still coordinate through a ZooKeeper ensemble.

## When to avoid
- You are building new coordination and would prefer an embedded Raft store such as etcd or Consul.

## Installation and setup
```bash
docker run -d --name zookeeper -p 2181:2181 zookeeper:latest
```

## Configuration and usage
```bash
bash
echo "ls /" | docker exec -i zookeeper zkCli.sh
```

## Limitations and trade-offs
- ZooKeeper's ephemeral and sequential znodes are powerful recipes, but ensemble operations and session semantics need specialist care.
- Quorum ensembles demand odd server counts, disciplined disk latency, and careful session timeout tuning.

## Security and trust
- Restrict client and quorum ports to the cluster network, enable authentication and TLS, and treat znode writes as privileged operations.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. ZooKeeper operational guidance for modern deployments and managed offerings was not verified in this record.
