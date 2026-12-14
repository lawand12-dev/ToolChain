---
schema_version: "2.0.0"
id: tech:kombu
record_revision: 1
kind: library
name: "Kombu"
aliases: []
summary: "Python messaging library providing a uniform producer-consumer API across AMQP, Redis, SQS, and other transports for Celery applications."
primary_category: data-systems
subcategory: messaging-pipelines
tags: ["messaging", "python", "open-source", "workflows"]
maintainer:
  name: "Celery contributors"
  type: community
  url: "https://docs.celeryq.dev"
external_ids:
  github_repo: celery/kombu
links:
  official_site: "https://kombu.readthedocs.io/"
  documentation: "https://docs.celeryq.dev/projects/kombu/en/latest/"
  repository: "https://github.com/celery/kombu"
license:
  spdx: "BSD-3-Clause"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Kombu is BSD-3-Clause open source; brokers and cloud queues it connects to are operated and billed separately."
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
      released_at: '2010-07-22'
    - major: '1'
      status: eol
      released_at: '2011-01-27'
      snapshot_path: "knowledge/versions/tech-kombu/1.md"
      migration_url: "https://pypi.org/pypi/kombu/json"
    - major: '2'
      status: eol
      released_at: '2012-01-15'
      snapshot_path: "knowledge/versions/tech-kombu/2.md"
      migration_url: "https://pypi.org/pypi/kombu/json"
    - major: '3'
      status: eol
      released_at: '2013-10-14'
      snapshot_path: "knowledge/versions/tech-kombu/3.md"
      migration_url: "https://pypi.org/pypi/kombu/json"
    - major: '4'
      status: unknown
      released_at: '2016-10-28'
    - major: '5'
      status: current
      released_at: '2020-08-05'
fit:
  use_when:
    - {statement: "Python messaging code needing one API across RabbitMQ, Redis, and cloud queue transports without broker lock-in.", evidence_ids: ["ev-002"]}
    - {statement: "Celery applications customizing transports, queues, exchanges, and serialization beyond default wiring.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a standalone broker daemon, non-Python producers, or high-level workflow orchestration rather than transport plumbing.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Kombu abstracts transports cleanly, at the cost of Python messaging concepts (exchanges, bindings) leaking into application design.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:celery, relation: works_with, status: conditional, conditions: "Kombu is the messaging transport library underneath Celery task queues and producer-consumer patterns.", evidence_ids: ["ev-002"]}
  - {target_id: tech:rabbitmq, relation: works_with, status: conditional, conditions: "Kombu commonly connects Python producers and consumers to RabbitMQ through its AMQP transport.", evidence_ids: ["ev-002"]}
  - target_id: tech:amqp
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:msgpack
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pymongo
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:boto3
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:urllib3
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:grpc
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:sqlalchemy
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:confluent-kafka
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Kombu runs in-process; authenticate to the broker with least-privilege credentials and validate untrusted message payloads."
lock_in:
  level: low
  notes: "BSD-licensed transport abstraction; broker-specific exchange and routing semantics still shape migration."
evidence:
  - {id: ev-001, claim: "Kombu GitHub repository publishes Kombu under the BSD 3-Clause License.", source_url: https://github.com/celery/kombu, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Kombu documentation covers transports, connections, producers, consumers, queues, and exchanges.", source_url: https://docs.celeryq.dev/projects/kombu/en/latest/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms celery/kombu latest stable version 5.7.0 (accessed 2026-12-12).","source_url":"https://github.com/celery/kombu/releases/tag/v5.7.0","source_tier":"tier2_registry_advisory","version_scope":"5.7.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:kombu: versions.tracked_majors (source: https://pypi.org/pypi/kombu/json).'
    source_url: https://pypi.org/pypi/kombu/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:amqp for tech:kombu: PyPI requires_dist of kombu@5.7.0: amqp>=5.4.2 (source: https://pypi.org/pypi/kombu/json).'
    source_url: https://pypi.org/pypi/kombu/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:msgpack for tech:kombu: PyPI requires_dist of kombu@5.7.0: msgpack==1.2.3; extra == "msgpack" (source: https://pypi.org/pypi/kombu/json).'
    source_url: https://pypi.org/pypi/kombu/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:kombu: PyPI requires_dist of kombu@5.7.0: PyYAML==6.0.3; extra == "yaml" (source: https://pypi.org/pypi/kombu/json).'
    source_url: https://pypi.org/pypi/kombu/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:kombu: PyPI requires_dist of kombu@5.7.0: packaging==26.3; extra == "redis" (source: https://pypi.org/pypi/kombu/json).'
    source_url: https://pypi.org/pypi/kombu/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pymongo for tech:kombu: PyPI requires_dist of kombu@5.7.0: pymongo==4.18.3; extra == "mongodb" (source: https://pypi.org/pypi/kombu/json).'
    source_url: https://pypi.org/pypi/kombu/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:boto3 for tech:kombu: PyPI requires_dist of kombu@5.7.0: boto3>=1.26.143; extra == "sqs" (source: https://pypi.org/pypi/kombu/json).'
    source_url: https://pypi.org/pypi/kombu/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:urllib3 for tech:kombu: PyPI requires_dist of kombu@5.7.0: urllib3>=1.26.16; extra == "sqs" (source: https://pypi.org/pypi/kombu/json).'
    source_url: https://pypi.org/pypi/kombu/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:grpc for tech:kombu: PyPI requires_dist of kombu@5.7.0: grpcio==1.85.1; extra == "gcpubsub" (source: https://pypi.org/pypi/kombu/json).'
    source_url: https://pypi.org/pypi/kombu/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:protobuf for tech:kombu: PyPI requires_dist of kombu@5.7.0: protobuf==7.36.2; extra == "gcpubsub" (source: https://pypi.org/pypi/kombu/json).'
    source_url: https://pypi.org/pypi/kombu/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:sqlalchemy for tech:kombu: PyPI requires_dist of kombu@5.7.0: sqlalchemy<2.2,>=1.4.54; extra == "sqlalchemy" (source: https://pypi.org/pypi/kombu/json).'
    source_url: https://pypi.org/pypi/kombu/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:confluent-kafka for tech:kombu: PyPI requires_dist of kombu@5.7.0: confluent-kafka==2.15.1; extra == "confluentkafka" (source: https://pypi.org/pypi/kombu/json).'
    source_url: https://pypi.org/pypi/kombu/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/kombu/json). pypi releases: major 0 last published 2010-11-30; major 2 first published 2012-01-15; zero publishes since || pypi releases: major 1 last…'
    source_url: https://pypi.org/pypi/kombu/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact Kombu transport feature parity across brokers was not verified in this record."
spec:
  package_ecosystem: "PyPI"
  package_name: "kombu"
  install_command: "pip install kombu[amqp]"
  module_formats: ["python package"]
---

# Kombu

## Overview
Kombu is the Python messaging library behind Celery, providing a uniform API for connections, exchanges, queues, producers, and consumers across many transports. Applications using Kombu directly write broker-agnostic messaging code with transport-specific extras installed on demand.

## When to use
- Python messaging code needing one API across RabbitMQ, Redis, and cloud queue transports without broker lock-in.
- Celery applications customizing transports, queues, exchanges, and serialization beyond default wiring.

## When to avoid
- You need a standalone broker daemon, non-Python producers, or high-level workflow orchestration rather than transport plumbing.

## Installation and setup
```bash
pip install 'kombu[amqp]'
```

## Configuration and usage
```python
from kombu import Connection
with Connection('amqp://guest:guest@localhost//') as conn:
    producer = conn.Producer(serializer='json')
    producer.publish({'hello': 'world'}, exchange='', routing_key='tasks')
```

## Limitations and trade-offs
- Kombu abstracts transports cleanly, at the cost of Python messaging concepts (exchanges, bindings) leaking into application design.
- Transport extras such as kombu[amqp] or redis support must be installed explicitly; core kombu alone does not talk to every broker.

## Security and trust
- Kombu runs in-process; authenticate to the broker with least-privilege credentials and validate untrusted message payloads.
- Run indexed content and local data files as trusted local data; apply the same input validation as any in-process library code.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact Kombu transport feature parity across brokers was not verified in this record.
