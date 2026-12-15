---
schema_version: "2.0.0"
id: tech:beanstalkd
record_revision: 2
kind: developer_tool
name: "Beanstalkd"
aliases: []
summary: "Simple fast work-queue daemon speaking a text protocol over TCP for background jobs with priorities, delays, and time-to-run limits."
primary_category: data-systems
subcategory: messaging-pipelines
tags: ["messaging", "open-source", "self-hosted", "workflows"]
maintainer:
  name: "Beanstalkd contributors"
  type: community
  url: "https://beanstalkd.github.io"
external_ids:
  github_repo: beanstalkd/beanstalkd
links:
  official_site: "https://beanstalkd.github.io/"
  documentation: "https://github.com/beanstalkd/beanstalkd/blob/master/doc/protocol.md"
  repository: "https://github.com/beanstalkd/beanstalkd"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Beanstalkd is MIT-licensed open source; hosting and job workers using it are operated separately."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos"]
languages: ["C"]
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
  latest_stable: "1.13"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Small systems needing a dead-simple TCP work queue for background jobs without broker routing features.", evidence_ids: ["ev-002"]}
    - {statement: "Prototypes and embedded tools where a single binary queue with priorities and delays is sufficient.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need pub/sub topics, message routing, persistence guarantees, or a large maintained broker ecosystem.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Beanstalkd simplicity is its appeal, at the cost of in-memory job storage, minimal features, and infrequent releases.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:celery, relation: alternative_to, status: conditional, conditions: "Both execute background jobs; Beanstalkd is a minimal standalone queue daemon while Celery is a Python distributed task framework.", evidence_ids: ["ev-002"]}
  - {target_id: tech:rabbitmq, relation: alternative_to, status: conditional, conditions: "Both deliver work to consumers; Beanstalkd is a simple in-memory job queue while RabbitMQ provides routable durable messaging.", evidence_ids: ["ev-002"]}
  - target_id: "tech:sidekiq"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both run background jobs; Beanstalkd is a standalone job-queue daemon while Sidekiq is a Ruby job framework backed by Redis."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Beanstalkd has no built-in authentication; bind it to trusted networks or localhost and restrict access at the firewall."
lock_in:
  level: low
  notes: "MIT-licensed single daemon speaking a documented text protocol; job producers are easy to repoint."
evidence:
  - {id: ev-001, claim: "Beanstalkd GitHub repository publishes Beanstalkd under the MIT License.", source_url: https://github.com/beanstalkd/beanstalkd, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Beanstalkd protocol documentation covers tubes, connections, job states, priorities, and delays.", source_url: https://github.com/beanstalkd/beanstalkd/blob/master/doc/protocol.md, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.13 confirmed via Official beanstalkd/beanstalkd GitHub tags: highest version tag is v1.13 (followed by v1.12, v1.11...); no release is marked Latest. (accessed 2026-12-12).", "source_url": "https://github.com/beanstalkd/beanstalkd/tags", "source_tier": "tier1_official_primary", "version_scope": "1.13", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact Beanstalkd release cadence and packaging support per platform were not verified in this record."
spec:
  interface: "daemon"
  install_methods: ["source build", "package manager"]
  primary_workflows: ["Put jobs on tubes with priority and delay", "Reserve and delete jobs from worker connections", "Release or bury jobs on failure"]
---

# Beanstalkd

## Overview
Beanstalkd is a small work-queue daemon speaking a simple text protocol over TCP. Producers put jobs into tubes with priorities, delays, and time-to-run limits; workers reserve, process, and delete jobs, with release and bury operations for failures.

## When to use
- Small systems needing a dead-simple TCP work queue for background jobs without broker routing features.
- Prototypes and embedded tools where a single binary queue with priorities and delays is sufficient.

## When to avoid
- You need pub/sub topics, message routing, persistence guarantees, or a large maintained broker ecosystem.

## Installation and setup
```bash
git clone https://github.com/beanstalkd/beanstalkd.git && cd beanstalkd && make && sudo make install && beanstalkd -l 127.0.0.1 -p 11300
```

## Configuration and usage
```python
import beanstalkc
conn = beanstalkc.Connection(host='127.0.0.1', port=11300)
conn.put('send-email', priority=10, delay=0, ttr=60)
```

## Limitations and trade-offs
- Beanstalkd simplicity is its appeal, at the cost of in-memory job storage, minimal features, and infrequent releases.
- Jobs live in memory by default and there is no persistence or authentication story; design workers for loss and redeploy accordingly.

## Security and trust
- Beanstalkd has no built-in authentication; bind it to trusted networks or localhost and restrict access at the firewall.
- Beanstalkd listens without authentication by default; bind to localhost or a private network and firewall port 11300.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact Beanstalkd release cadence and packaging support per platform were not verified in this record.
