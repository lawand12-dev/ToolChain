---
schema_version: "2.0.0"
id: tech:celery
record_revision: 1
kind: library
name: "Celery"
aliases: []
summary: "Distributed task queue for Python providing brokers, result backends, retries, routing, and periodic tasks for background work."
primary_category: data-systems
subcategory: messaging-pipelines
tags: ["messaging", "python", "workflows", "open-source", "distributed-systems"]
maintainer:
  name: "Celery contributors"
  type: community
  url: "https://docs.celeryq.dev"
external_ids:
  github_repo: celery/celery
  context7_id: /celery/celery
links:
  official_site: "https://www.celeryq.dev/"
  documentation: "https://docs.celeryq.dev/en/stable/"
  repository: "https://github.com/celery/celery"
license:
  spdx: "BSD-3-Clause"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Celery is BSD-3-Clause open source; brokers such as Redis or RabbitMQ are operated separately."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "5.7.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2009-04-27"
    - major: '1'
      status: unknown
      released_at: "2010-02-10"
    - major: '2'
      status: unknown
      released_at: "2010-07-02"
    - major: '3'
      status: unknown
      released_at: "2012-07-07"
    - major: '4'
      status: unknown
      released_at: "2016-11-04"
    - major: '5'
      status: current
      released_at: "2020-09-24"
fit:
  use_when:
    - {statement: "Python applications need distributed background tasks with retries, routing, and result tracking across workers.", evidence_ids: ["ev-002"]}
    - {statement: "Teams want periodic schedules and task workflows over Redis or RabbitMQ brokers.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your stack is not Python, or tasks are tiny fire-and-forget jobs a simpler queue such as RQ already covers.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Celery's routing and retry depth fit complex pipelines, at the cost of broker, backend, and worker operational surface.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:redis, relation: works_with, status: conditional, conditions: "Celery commonly uses Redis as its message broker and optional result backend for task distribution.", evidence_ids: ["ev-002"]}
  - {target_id: tech:rabbitmq, relation: works_with, status: conditional, conditions: "Celery commonly uses RabbitMQ as its AMQP broker for reliable task delivery.", evidence_ids: ["ev-002"]}
  - {target_id: tech:sidekiq, relation: alternative_to, status: conditional, conditions: "Both run background jobs durably; Celery targets Python workers while Sidekiq targets Ruby applications over Redis.", evidence_ids: ["ev-002"]}
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Celery workers execute pickled or serialized task payloads; use JSON serializers, authenticate to the broker, and isolate worker processes."
lock_in:
  level: low
  notes: "BSD-3-Clause Python library over standard brokers; task signatures and routing shape migration effort."
evidence:
  - {id: ev-001, claim: "Celery GitHub repository publishes Celery under the BSD 3-Clause license.", source_url: "https://github.com/celery/celery", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Celery documentation covers brokers, workers, tasks, routing, retries, and beat schedules.", source_url: "https://docs.celeryq.dev/en/stable/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms celery/celery latest stable version 5.7.0 (accessed 2026-12-12).","source_url":"https://github.com/celery/celery/releases/tag/v5.7.0","source_tier":"tier2_registry_advisory","version_scope":"5.7.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:celery: versions.tracked_majors (source: https://pypi.org/pypi/celery/json).'
    source_url: https://pypi.org/pypi/celery/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Celery broker and backend compatibility matrices were not verified in this record."
spec:
  package_ecosystem: "PyPI"
  package_name: "celery"
  install_command: "pip install celery"
  module_formats: ["python package"]
---

# Celery

## Overview
Celery is a distributed task queue for Python. Applications enqueue tasks to a broker such as Redis or RabbitMQ, worker processes execute them with retries and routing, beat schedules periodic jobs, and results can be stored in a backend.

## When to use
- Python applications need distributed background tasks with retries, routing, and result tracking across workers.
- Teams want periodic schedules and task workflows over Redis or RabbitMQ brokers.

## When to avoid
- Your stack is not Python, or tasks are tiny fire-and-forget jobs a simpler queue such as RQ already covers.

## Installation and setup
```bash
pip install celery
```

## Configuration and usage
```python
from celery import Celery
app = Celery('tasks', broker='redis://localhost:6379/0', backend='redis://localhost:6379/0')
@app.task
def add(x, y): return x + y
result = add.delay(2, 3)
print(result.get(timeout=10))
```

## Limitations and trade-offs
- Celery's routing and retry depth fit complex pipelines, at the cost of broker, backend, and worker operational surface.
- Exactly-once semantics are not guaranteed end-to-end; tasks must be idempotent across broker redelivery and worker crashes.

## Security and trust
- Celery workers execute pickled or serialized task payloads; use JSON serializers, authenticate to the broker, and isolate worker processes.
- Never deserialize untrusted task payloads with pickle; restrict broker access and run workers with least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Celery broker and backend compatibility matrices were not verified in this record.
