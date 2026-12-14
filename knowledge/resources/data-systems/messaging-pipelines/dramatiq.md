---
schema_version: "2.0.0"
id: tech:dramatiq
record_revision: 1
kind: library
name: "Dramatiq"
aliases: []
summary: "Python distributed task processing library providing actors, middleware, retries, and broker-backed queues over Redis and RabbitMQ."
primary_category: data-systems
subcategory: messaging-pipelines
tags: ["python", "messaging", "workflows", "open-source", "distributed-systems"]
maintainer:
  name: "Dramatiq contributors"
  type: community
  url: "https://dramatiq.io"
external_ids:
  github_repo: Bogdanp/dramatiq
links:
  official_site: "https://dramatiq.io/"
  documentation: "https://dramatiq.io/guide.html"
  repository: "https://github.com/Bogdanp/dramatiq"
license:
  spdx: "LGPL-3.0-only"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Dramatiq is LGPL-3.0 open source; brokers such as Redis or RabbitMQ are operated separately."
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
  latest_stable: "2.2.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2017-06-02'
    - major: '1'
      status: unknown
      released_at: '2018-03-31'
    - major: '2'
      status: current
      released_at: '2025-11-18'
fit:
  use_when:
    - {statement: "Python applications needing lightweight distributed tasks with actors, middleware, retries, and RabbitMQ or Redis brokers.", evidence_ids: ["ev-002"]}
    - {statement: "Services that want Celery-style background work with explicit middleware composition and fewer framework conventions.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your stack is not Python, or you need a full workflow engine rather than broker-backed background task actors.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Dramatiq middleware model keeps task processing explicit, at the cost of assembling retries, monitoring, and scheduling pieces yourself.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:celery, relation: alternative_to, status: conditional, conditions: "Both run Python background tasks over brokers; Dramatiq centers actors and middleware while Celery adds beat scheduling and result backends.", evidence_ids: ["ev-002"]}
  - {target_id: tech:rq, relation: alternative_to, status: conditional, conditions: "Both process Python jobs from queues; Dramatiq adds actors, middleware, and multiple broker support beyond RQ Redis-centered design.", evidence_ids: ["ev-002"]}
  - {target_id: tech:redis, relation: works_with, status: conditional, conditions: "Dramatiq commonly uses Redis as a broker and middleware backend for task delivery.", evidence_ids: ["ev-002"]}
  - target_id: tech:gevent
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:prometheus-client
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:watchdog
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Dramatiq workers execute actor code with broker-delivered arguments; validate messages, authenticate to the broker, and use least-privilege access."
lock_in:
  level: low
  notes: "LGPL-3.0 Python library over standard brokers; actor signatures and middleware shape migration to Celery or RQ."
evidence:
  - {id: ev-001, claim: "Dramatiq GitHub repository publishes Dramatiq under the GNU LGPL version 3.", source_url: https://github.com/Bogdanp/dramatiq, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Dramatiq guide covers actors, brokers, middleware, retries, and result backends.", source_url: https://dramatiq.io/guide.html, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms Bogdanp/dramatiq latest stable version 2.2.1 (accessed 2026-12-12).","source_url":"https://github.com/Bogdanp/dramatiq/releases/tag/v2.2.1","source_tier":"tier2_registry_advisory","version_scope":"2.2.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:dramatiq: versions.tracked_majors (source: https://pypi.org/pypi/dramatiq/json).'
    source_url: https://pypi.org/pypi/dramatiq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:gevent for tech:dramatiq: PyPI requires_dist of dramatiq@2.2.1: gevent>=25.9.1; extra == "gevent" (source: https://pypi.org/pypi/dramatiq/json).'
    source_url: https://pypi.org/pypi/dramatiq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:prometheus-client for tech:dramatiq: PyPI requires_dist of dramatiq@2.2.1: prometheus-client>=0.2; extra == "prometheus" (source: https://pypi.org/pypi/dramatiq/json).'
    source_url: https://pypi.org/pypi/dramatiq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:watchdog for tech:dramatiq: PyPI requires_dist of dramatiq@2.2.1: watchdog>=6.0.0; extra == "watch" (source: https://pypi.org/pypi/dramatiq/json).'
    source_url: https://pypi.org/pypi/dramatiq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/dramatiq/json). pypi releases: major 0 last published 2018-03-17; major 2 first published 2025-11-18; zero publishes since'
    source_url: https://pypi.org/pypi/dramatiq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Dramatiq broker and middleware compatibility matrices were not verified in this record."
spec:
  package_ecosystem: "PyPI"
  package_name: "dramatiq"
  install_command: "pip install dramatiq"
  module_formats: ["python package"]
---

# Dramatiq

## Overview
Dramatiq is a Python library for distributed background tasks. Functions become actors enqueued to a broker, middleware composes retries and age limits around execution, and worker processes consume messages from Redis or RabbitMQ.

## When to use
- Python applications needing lightweight distributed tasks with actors, middleware, retries, and RabbitMQ or Redis brokers.
- Services that want Celery-style background work with explicit middleware composition and fewer framework conventions.

## When to avoid
- Your stack is not Python, or you need a full workflow engine rather than broker-backed background task actors.

## Installation and setup
```bash
pip install dramatiq
```

## Configuration and usage
```python
import dramatiq

@dramatiq.actor
def send_receipt(order_id):
    print(f"sending receipt {order_id}")

send_receipt.send_with_options(args=(42,), delay=5000)
```

## Limitations and trade-offs
- Dramatiq middleware model keeps task processing explicit, at the cost of assembling retries, monitoring, and scheduling pieces yourself.
- Periodic scheduling and result handling come from middleware or external schedulers; Dramatiq stays a task library, not a workflow platform.

## Security and trust
- Dramatiq workers execute actor code with broker-delivered arguments; validate messages, authenticate to the broker, and use least-privilege access.
- Never deserialize untrusted task payloads with pickle; restrict broker access and run workers with least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Dramatiq broker and middleware compatibility matrices were not verified in this record.
