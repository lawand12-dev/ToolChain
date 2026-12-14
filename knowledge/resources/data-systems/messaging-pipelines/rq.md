---
schema_version: "2.0.0"
id: tech:rq
record_revision: 1
kind: library
name: "RQ"
aliases: ["Redis Queue"]
summary: "Simple Python job queue backed by Redis providing enqueue, worker execution, retries, and scheduled jobs with minimal machinery."
primary_category: data-systems
subcategory: messaging-pipelines
tags: ["messaging", "python", "workflows", "open-source"]
maintainer:
  name: "RQ contributors"
  type: community
  url: "https://python-rq.org"
external_ids:
  context7_id: "/rq/rq"
  github_repo: rq/rq
links:
  official_site: "https://python-rq.org/"
  documentation: "https://python-rq.org/docs/"
  repository: "https://github.com/rq/rq"
license:
  spdx: "BSD-3-Clause"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "RQ is BSD-3-Clause open source; the Redis server it requires is operated separately."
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
  latest_stable: "3.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2013-12-16'
    - major: '1'
      status: unknown
      released_at: '2019-04-06'
    - major: '2'
      status: unknown
      released_at: '2024-10-28'
    - major: '3'
      status: current
      released_at: '2026-10-28'
fit:
  use_when:
    - {statement: "Python applications need simple durable background jobs on Redis without Celery-scale routing or workflow features.", evidence_ids: ["ev-002"]}
    - {statement: "Teams want a small, inspectable queue with workers, retries, and job registries.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need complex routing, canvas workflows, or periodic scheduling beyond simple delayed jobs; consider Celery.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "RQ's simplicity eases adoption, at the cost of fewer orchestration features than Celery.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:redis, relation: requires, status: conditional, conditions: "RQ jobs, queues, and registries are stored in Redis, so a reachable Redis instance is mandatory.", evidence_ids: ["ev-002"]}
  - {target_id: tech:celery, relation: alternative_to, status: conditional, conditions: "Both run Python background jobs; RQ keeps a minimal Redis-backed model while Celery adds routing, workflows, and multiple brokers.", evidence_ids: ["ev-002"]}
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:croniter
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "RQ workers execute Python callables from Redis payloads; authenticate Redis, avoid untrusted job enqueues, and isolate workers."
lock_in:
  level: low
  notes: "BSD-3-Clause Python library over Redis lists and hashes; job functions remain portable Python callables."
evidence:
  - {id: ev-001, claim: "RQ GitHub repository publishes RQ under the BSD 3-Clause license.", source_url: "https://github.com/rq/rq", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official RQ documentation covers queues, workers, job timeouts, retries, and scheduling on Redis.", source_url: "https://python-rq.org/docs/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms rq/rq latest stable version 3.1 (accessed 2026-12-12).","source_url":"https://github.com/rq/rq/releases/tag/v3.1","source_tier":"tier2_registry_advisory","version_scope":"3.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:rq: versions.tracked_majors (source: https://pypi.org/pypi/rq/json).'
    source_url: https://pypi.org/pypi/rq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:click for tech:rq: PyPI requires_dist of rq@3.1.0: click>=5 (source: https://pypi.org/pypi/rq/json).'
    source_url: https://pypi.org/pypi/rq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:croniter for tech:rq: PyPI requires_dist of rq@3.1.0: croniter (source: https://pypi.org/pypi/rq/json).'
    source_url: https://pypi.org/pypi/rq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/rq/json). pypi releases: major 0 last published 2018-12-11; major 2 first published 2024-10-28; zero publishes since'
    source_url: https://pypi.org/pypi/rq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "RQ Redis compatibility and high-availability deployment guidance were not verified in this record."
spec:
  package_ecosystem: "PyPI"
  package_name: "rq"
  install_command: "pip install rq"
  module_formats: ["python package"]
---

# RQ

## Overview
RQ is a Python library for queueing jobs on Redis. Producers enqueue function calls, simple worker processes pop and execute them, and Redis registries track deferred, scheduled, failed, and finished jobs for inspection.

## When to use
- Python applications need simple durable background jobs on Redis without Celery-scale routing or workflow features.
- Teams want a small, inspectable queue with workers, retries, and job registries.

## When to avoid
- You need complex routing, canvas workflows, or periodic scheduling beyond simple delayed jobs; consider Celery.

## Installation and setup
```bash
pip install rq
```

## Configuration and usage
```python
from redis import Redis
from rq import Queue
q = Queue(connection=Redis(host='localhost', port=6379))
job = q.enqueue('mymodule.add', 2, 3)
print(job.result)
```

## Limitations and trade-offs
- RQ's simplicity eases adoption, at the cost of fewer orchestration features than Celery.
- Redis is both broker and state store, so Redis availability bounds queue availability; no multi-broker routing exists.

## Security and trust
- RQ workers execute Python callables from Redis payloads; authenticate Redis, avoid untrusted job enqueues, and isolate workers.
- Keep Redis access authenticated and network-restricted; workers run enqueued code with their own privileges.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. RQ Redis compatibility and high-availability deployment guidance were not verified in this record.
