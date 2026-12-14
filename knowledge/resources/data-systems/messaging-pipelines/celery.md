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
      status: eol
      released_at: '2009-04-27'
    - major: '1'
      status: eol
      released_at: '2010-02-10'
      snapshot_path: "knowledge/versions/tech-celery/1.md"
      migration_url: "https://pypi.org/pypi/celery/json"
    - major: '2'
      status: eol
      released_at: '2010-07-02'
      snapshot_path: "knowledge/versions/tech-celery/2.md"
      migration_url: "https://pypi.org/pypi/celery/json"
    - major: '3'
      status: eol
      released_at: '2012-07-07'
      snapshot_path: "knowledge/versions/tech-celery/3.md"
      migration_url: "https://pypi.org/pypi/celery/json"
    - major: '4'
      status: unknown
      released_at: '2016-11-04'
    - major: '5'
      status: current
      released_at: '2020-09-24'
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
  - target_id: tech:billiard
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:kombu
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:click-plugins
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:python-dateutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:tzlocal
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:brotli
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:django
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:boto3
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:gevent
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:grpc
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:urllib3
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:zstandard
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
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
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:billiard for tech:celery: PyPI requires_dist of celery@5.7.0: billiard>=4.3.2 (source: https://pypi.org/pypi/celery/json).'
    source_url: https://pypi.org/pypi/celery/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:kombu for tech:celery: PyPI requires_dist of celery@5.7.0: kombu>=5.7.0 (source: https://pypi.org/pypi/celery/json).'
    source_url: https://pypi.org/pypi/celery/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:click for tech:celery: PyPI requires_dist of celery@5.7.0: click<9.0,>=8.3.1 (source: https://pypi.org/pypi/celery/json).'
    source_url: https://pypi.org/pypi/celery/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:click-plugins for tech:celery: PyPI requires_dist of celery@5.7.0: click-plugins>=1.1.1.2 (source: https://pypi.org/pypi/celery/json).'
    source_url: https://pypi.org/pypi/celery/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:python-dateutil for tech:celery: PyPI requires_dist of celery@5.7.0: python-dateutil==2.9.0.post0 (source: https://pypi.org/pypi/celery/json).'
    source_url: https://pypi.org/pypi/celery/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:tzlocal for tech:celery: PyPI requires_dist of celery@5.7.0: tzlocal (source: https://pypi.org/pypi/celery/json).'
    source_url: https://pypi.org/pypi/celery/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:cryptography for tech:celery: PyPI requires_dist of celery@5.7.0: cryptography==50.0.2; extra == "auth" (source: https://pypi.org/pypi/celery/json).'
    source_url: https://pypi.org/pypi/celery/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:brotli for tech:celery: PyPI requires_dist of celery@5.7.0: brotli>=1.2.1; platform_python_implementation == "CPython" and extra == "brotli" (source: https://pypi.org/pypi/celery/json).'
    source_url: https://pypi.org/pypi/celery/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:django for tech:celery: PyPI requires_dist of celery@5.7.0: Django>=3.2.1; extra == "django" (source: https://pypi.org/pypi/celery/json).'
    source_url: https://pypi.org/pypi/celery/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:boto3 for tech:celery: PyPI requires_dist of celery@5.7.0: boto3>=1.26.143; extra == "dynamodb" (source: https://pypi.org/pypi/celery/json).'
    source_url: https://pypi.org/pypi/celery/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:gevent for tech:celery: PyPI requires_dist of celery@5.7.0: gevent==26.9.0; extra == "gevent" (source: https://pypi.org/pypi/celery/json).'
    source_url: https://pypi.org/pypi/celery/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:grpc for tech:celery: PyPI requires_dist of celery@5.7.0: grpcio==1.85.1; extra == "gcs" (source: https://pypi.org/pypi/celery/json).'
    source_url: https://pypi.org/pypi/celery/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:celery: PyPI requires_dist of celery@5.7.0: pydantic==2.14.1; extra == "pydantic" (source: https://pypi.org/pypi/celery/json).'
    source_url: https://pypi.org/pypi/celery/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:urllib3 for tech:celery: PyPI requires_dist of celery@5.7.0: urllib3>=1.26.16; extra == "sqs" (source: https://pypi.org/pypi/celery/json).'
    source_url: https://pypi.org/pypi/celery/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:zstandard for tech:celery: PyPI requires_dist of celery@5.7.0: zstandard==0.23.0; extra == "zstd" (source: https://pypi.org/pypi/celery/json).'
    source_url: https://pypi.org/pypi/celery/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/celery/json). pypi releases: major 0 last published 2010-02-05; major 3 first published 2012-07-07; zero publishes since || pypi releases: major 1 las…'
    source_url: https://pypi.org/pypi/celery/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
