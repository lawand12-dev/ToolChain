---
schema_version: "2.0.0"
id: tech:bullmq
record_revision: 1
kind: library
name: "BullMQ"
summary: "Redis-based distributed job queue for Node.js providing delayed, prioritized, and repeatable jobs with workers, retries, and rate limiting."
primary_category: data-systems
subcategory: messaging-pipelines
tags: ["javascript", "nodejs", "messaging", "workflows", "open-source"]
maintainer:
  name: "BullMQ contributors"
  type: community
  url: "https://bullmq.io"
external_ids:
  github_repo: taskforcesh/bullmq
links:
  official_site: "https://bullmq.io"
  documentation: "https://docs.bullmq.io/"
  repository: "https://github.com/taskforcesh/bullmq"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "BullMQ is MIT-licensed open source; you operate or host the Redis it uses."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript", "TypeScript"]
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
  latest_stable: "6.7.14"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2015-04-04'
    - major: '1'
      status: eol
      released_at: '2019-10-27'
      snapshot_path: "knowledge/versions/tech-bullmq/1.md"
      migration_url: "https://registry.npmjs.org/bullmq"
    - major: '2'
      status: eol
      released_at: '2022-09-21'
      snapshot_path: "knowledge/versions/tech-bullmq/2.md"
      migration_url: "https://registry.npmjs.org/bullmq"
    - major: '3'
      status: unknown
      released_at: '2022-10-25'
    - major: '4'
      status: unknown
      released_at: '2023-06-21'
    - major: '5'
      status: unknown
      released_at: '2023-12-21'
    - major: '6'
      status: current
      released_at: '2026-07-30'
fit:
  use_when:
    - {statement: "A Node.js app needs background jobs with retries, delays, and concurrency control over Redis.", evidence_ids: ["ev-002"]}
    - {statement: "Job processing should scale out to independent worker processes.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your environment has no Redis deployment and adding one only for jobs is not justified.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "BullMQ reliability depends entirely on Redis persistence and eviction settings; volatile Redis loses queued jobs.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:redis, relation: works_with, status: conditional, conditions: "BullMQ stores queues, delayed jobs, and locks in Redis.", evidence_ids: ["ev-002"]}
  - {target_id: tech:valkey, relation: works_with, status: conditional, conditions: "BullMQ can target Valkey where its Redis commands are compatible in your Redis client.", evidence_ids: ["ev-002"]}
  - target_id: tech:cron-parser
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:msgpackr
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "database_credentials"]
  trust_notes: "Workers execute job payloads as trusted application code; validate job data and keep Redis AUTH and TLS enabled because queues hold operational control."
lock_in:
  level: low
  notes: "MIT-licensed client library; jobs live in Redis, so data portability depends on your Redis exports, not BullMQ."
evidence:
  - {id: ev-001, claim: "BullMQ GitHub repository publishes the Node.js job queue under the MIT License.", source_url: "https://github.com/taskforcesh/bullmq", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official BullMQ documentation describes queues, workers, retries, delayed and repeatable jobs over Redis.", source_url: "https://docs.bullmq.io/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms taskforcesh/bullmq latest stable version 6.7.14 (accessed 2026-12-12).","source_url":"https://github.com/taskforcesh/bullmq/releases/tag/v6.7.14","source_tier":"tier2_registry_advisory","version_scope":"6.7.14","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:bullmq: versions.tracked_majors (source: https://registry.npmjs.org/bullmq).'
    source_url: https://registry.npmjs.org/bullmq
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:cron-parser for tech:bullmq: npm registry dependencies of bullmq@6.7.14: 5.10.7 (source: https://registry.npmjs.org/bullmq).'
    source_url: https://registry.npmjs.org/bullmq
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:msgpackr for tech:bullmq: npm registry dependencies of bullmq@6.7.14: 2.1.4 (source: https://registry.npmjs.org/bullmq).'
    source_url: https://registry.npmjs.org/bullmq
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:bullmq: npm registry dependencies of bullmq@6.7.14: 7.8.6 (source: https://registry.npmjs.org/bullmq).'
    source_url: https://registry.npmjs.org/bullmq
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:tslib for tech:bullmq: npm registry dependencies of bullmq@6.7.14: 2.9.1 (source: https://registry.npmjs.org/bullmq).'
    source_url: https://registry.npmjs.org/bullmq
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/bullmq). npm time: major 0 last published 2015-04-04; major 4 first published 2019-09-30; zero publishes since || npm time: major 1 last publishe…'
    source_url: https://registry.npmjs.org/bullmq
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact BullMQ and Redis client version pairing was not verified in this record."
spec:
  package_ecosystem: "npm"
  package_name: "bullmq"
  install_command: "npm install bullmq"
  module_formats: ["cjs", "esm"]
  typescript_types: "bundled"
---

# BullMQ

## Overview
BullMQ is a Node.js library for distributed job queues built on Redis. Producers add jobs with delays, priorities, retries, and repeat schedules; independent Worker processes consume them with concurrency and rate-limit controls.

## When to use
- A Node.js app needs background jobs with retries, delays, and concurrency control over Redis.
- Job processing should scale out to independent worker processes.

## When to avoid
- Your environment has no Redis deployment and adding one only for jobs is not justified.

## Installation and setup
```bash
npm install bullmq
```

## Configuration and usage
```javascript
import { Queue, Worker } from "bullmq";

const queue = new Queue("emails", { connection: { host: "localhost", port: 6379 } });
await queue.add("welcome", { userId: 1 });

new Worker("emails", async (job) => {
  console.log("sending to", job.data.userId);
}, { connection: { host: "localhost", port: 6379 } });
```

## Limitations and trade-offs
- BullMQ reliability depends entirely on Redis persistence and eviction settings; volatile Redis loses queued jobs.
- Concurrency, stalled-job checks, and lock duration must match job runtimes or slow jobs are marked failed and retried.

## Security and trust
- Workers execute job payloads as trusted application code; validate job data and keep Redis AUTH and TLS enabled because queues hold operational control.
- Scope credentials per environment and review executable definitions like application code.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository or official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact BullMQ and Redis client version pairing was not verified in this record.
