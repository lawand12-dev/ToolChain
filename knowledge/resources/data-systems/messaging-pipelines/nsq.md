---
schema_version: "2.0.0"
id: tech:nsq
record_revision: 2
kind: developer_tool
name: "NSQ"
aliases: []
summary: "Distributed realtime messaging system built around topics and channels with binary protocol clients and at-least-once delivery."
primary_category: data-systems
subcategory: messaging-pipelines
tags: ["messaging", "open-source", "self-hosted", "go", "distributed-systems"]
maintainer:
  name: "NSQ contributors"
  type: community
  url: "https://nsq.io"
external_ids:
  github_repo: nsqio/nsq
links:
  official_site: "https://nsq.io/"
  documentation: "https://nsq.io/overview/"
  repository: "https://github.com/nsqio/nsq"
license:
  spdx: "MPL-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "NSQ is MPL-2.0 open source; you operate the nsqd, lookupd, and admin components."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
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
  latest_stable: "1.3.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2013-07-02'
    - major: '1'
      status: current
      released_at: '2018-08-19'
fit:
  use_when:
    - {statement: "Services need simple realtime fan-out where each consumer group gets its own channel queue.", evidence_ids: ["ev-002"]}
    - {statement: "Go-based pipelines want a lightweight distributed broker without a JVM estate.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need durable replayable logs, strict ordering, or enterprise broker features such as JMS and transactions.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "NSQ's topic and channel model is simple and fast, but delivery is at-least-once with in-memory queues that disk-back only under pressure.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:kafka, relation: alternative_to, status: conditional, conditions: "Both move messages between systems; NSQ is a realtime topic and channel broker while Kafka is a durable replayable log.", evidence_ids: ["ev-002"]}
  - {target_id: tech:nats, relation: alternative_to, status: conditional, conditions: "Both are lightweight messaging systems; NSQ persists queued messages per channel while NATS centers on subject-based pub/sub.", evidence_ids: ["ev-002"]}
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Deploy NSQ via its official Docker image or published binaries."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Bind nsqd and lookupd to trusted networks or authenticate clients, and restrict the HTTP interfaces to operators."
lock_in:
  level: low
  notes: "MPL-2.0 Go system; topics, channels, and client libraries are small portable concepts to reimplement on another broker."
evidence:
  - {id: ev-001, claim: "NSQ GitHub repository publishes NSQ under the Mozilla Public License 2.0.", source_url: "https://github.com/nsqio/nsq", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official NSQ documentation covers nsqd, lookupd, topics, channels, and the binary protocol.", source_url: "https://nsq.io/overview/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official nsqio/nsq release v1.3.0 confirms latest stable version 1.3.0.", source_url: "https://github.com/nsqio/nsq/releases/tag/v1.3.0", source_tier: "tier1_official_primary", version_scope: "1.3.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official nsqio/nsq releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/nsqio/nsq/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official nsqio/nsq releases page lists versioned releases with publication dates."
    source_url: "https://github.com/nsqio/nsq/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official NSQ README states NSQ publishes binary releases for Linux, Darwin, FreeBSD and Windows, as well as an official Docker image."
    source_url: "https://raw.githubusercontent.com/nsqio/nsq/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "NSQ managed hosting offerings and current client library support were not verified in this record."
spec:
  interface: "daemon"
  install_methods: ["Docker", "tarball download", "go install"]
  primary_workflows: ["Publish messages to topics", "Subscribe consumers to channels", "Discover nodes via lookupd"]
---

# NSQ

## Overview
NSQ is a distributed message queue built for realtime systems. Producers publish to topics, each consumer service subscribes through its own channel, and nsqd nodes discovered via lookupd deliver messages at-least-once with client-driven retries and finishing.

## When to use
- Services need simple realtime fan-out where each consumer group gets its own channel queue.
- Go-based pipelines want a lightweight distributed broker without a JVM estate.

## When to avoid
- You need durable replayable logs, strict ordering, or enterprise broker features such as JMS and transactions.

## Installation and setup
```bash
docker run -d --name nsqd -p 4150:4150 -p 4151:4151 nsqio/nsq:latest /nsqd --broadcast-address=127.0.0.1
```

## Configuration and usage
```bash
curl -d '{"order_id": 1}' 'http://127.0.0.1:4151/pub?topic=orders'
```

## Limitations and trade-offs
- NSQ's topic and channel model is simple and fast, but delivery is at-least-once with in-memory queues that disk-back only under pressure.
- No built-in ordering, schemas, or replay retention; consumers must tolerate duplicates and downstream sinks must handle redelivery.

## Security and trust
- Bind nsqd and lookupd to trusted networks or authenticate clients, and restrict the HTTP interfaces to operators.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. NSQ managed hosting offerings and current client library support were not verified in this record.
