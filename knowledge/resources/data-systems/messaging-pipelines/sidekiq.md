---
schema_version: "2.0.0"
id: tech:sidekiq
record_revision: 2
kind: library
name: "Sidekiq"
aliases: []
summary: "Background job processor for Ruby using Redis queues with retries, middleware, scheduled jobs, and a monitoring dashboard."
primary_category: data-systems
subcategory: messaging-pipelines
tags: ["messaging", "workflows", "open-source"]
maintainer:
  name: "Sidekiq"
  type: company
  url: "https://sidekiq.io"
external_ids:
  github_repo: sidekiq/sidekiq
links:
  official_site: "https://sidekiq.io/"
  documentation: "https://github.com/sidekiq/sidekiq/wiki"
  repository: "https://github.com/sidekiq/sidekiq"
license:
  spdx: "LGPL-3.0-only"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Sidekiq open source is LGPL-3.0; Pro and Enterprise editions with advanced features are commercially licensed."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Ruby"]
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
  latest_stable: 8.1.8
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2012-02-05'
    - major: '1'
      status: eol
      released_at: '2012-04-10'
      snapshot_path: "knowledge/versions/tech-sidekiq/1.md"
      migration_url: "https://rubygems.org/api/v1/versions/sidekiq.json"
    - major: '2'
      status: eol
      released_at: '2012-06-01'
      snapshot_path: "knowledge/versions/tech-sidekiq/2.md"
      migration_url: "https://rubygems.org/api/v1/versions/sidekiq.json"
    - major: '3'
      status: eol
      released_at: '2014-03-28'
      snapshot_path: "knowledge/versions/tech-sidekiq/3.md"
      migration_url: "https://rubygems.org/api/v1/versions/sidekiq.json"
    - major: '4'
      status: eol
      released_at: '2015-11-16'
      snapshot_path: "knowledge/versions/tech-sidekiq/4.md"
      migration_url: "https://rubygems.org/api/v1/versions/sidekiq.json"
    - major: '5'
      status: eol
      released_at: '2017-04-25'
      snapshot_path: "knowledge/versions/tech-sidekiq/5.md"
      migration_url: "https://rubygems.org/api/v1/versions/sidekiq.json"
    - major: '6'
      status: eol
      released_at: '2019-08-30'
      snapshot_path: "knowledge/versions/tech-sidekiq/6.md"
      migration_url: "https://rubygems.org/api/v1/versions/sidekiq.json"
    - major: '7'
      status: unknown
      released_at: '2022-10-27'
    - major: '8'
      status: current
      released_at: '2025-03-05'
fit:
  use_when:
    - {statement: "Ruby applications need background jobs on Redis with retries, scheduling, uniqueness, and batching middleware.", evidence_ids: ["ev-002"]}
    - {statement: "Rails services want a mature worker framework with a web dashboard for queue inspection.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your stack is not Ruby, or you require Sidekiq Pro and Enterprise features without a commercial license.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Sidekiq's Redis-backed simplicity fits Rails well, at the cost of Redis as a single operational dependency.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:redis, relation: requires, status: conditional, conditions: "Sidekiq queues, schedules, and retry sets are stored in Redis, so a reachable Redis instance is mandatory.", evidence_ids: ["ev-002"]}
  - {target_id: tech:celery, relation: alternative_to, status: conditional, conditions: "Both run durable background jobs; Sidekiq targets Ruby over Redis while Celery targets Python over multiple brokers.", evidence_ids: ["ev-002"]}
  - target_id: "tech:ruby"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Sidekiq jobs are Ruby classes run by the Sidekiq Ruby gem."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Sidekiq workers execute job classes with application privileges; authenticate Redis and protect the monitoring UI."
lock_in:
  level: medium
  notes: "LGPL-3.0 core with commercial editions; job classes and middleware shape Ruby application architecture."
evidence:
  - {id: ev-001, claim: "Sidekiq GitHub repository publishes Sidekiq open source under the LGPL-3.0 license.", source_url: "https://github.com/sidekiq/sidekiq", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Sidekiq wiki covers queues, retries, middleware, scheduling, and the Web UI.", source_url: "https://github.com/sidekiq/sidekiq/wiki", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official sidekiq/sidekiq release v8.1.8 confirms latest stable version 8.1.8 (accessed 2026-12-12)."
    source_url: "https://github.com/sidekiq/sidekiq/releases/tag/v8.1.8"
    source_tier: "tier1_official_primary"
    version_scope: "8.1.8"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official sidekiq/sidekiq releases page publishes the 8.x release history used for tracked majors."
    source_url: "https://github.com/sidekiq/sidekiq/releases"
    source_tier: "tier1_official_primary"
    version_scope: "8.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Sidekiq wiki describes Sidekiq as a full-featured background job framework for Ruby."
    source_url: "https://github.com/sidekiq/sidekiq/wiki"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Sidekiq Pro and Enterprise feature boundaries and pricing were not verified in this record."
spec:
  package_ecosystem: "RubyGems"
  package_name: "sidekiq"
  install_command: "gem install sidekiq"
  module_formats: ["ruby gem"]
---

# Sidekiq

## Overview
Sidekiq is a background job framework for Ruby. Job classes are enqueued onto Redis-backed queues, worker processes execute them with automatic retries and middleware, and a built-in dashboard exposes queue health and failures.

## When to use
- Ruby applications need background jobs on Redis with retries, scheduling, uniqueness, and batching middleware.
- Rails services want a mature worker framework with a web dashboard for queue inspection.

## When to avoid
- Your stack is not Ruby, or you require Sidekiq Pro and Enterprise features without a commercial license.

## Installation and setup
```bash
gem install sidekiq
```

## Configuration and usage
```ruby
require 'sidekiq'
class ReportJob
  include Sidekiq::Job
  def perform(user_id); run_report(user_id); end
end
ReportJob.perform_async(42)
```

## Limitations and trade-offs
- Sidekiq's Redis-backed simplicity fits Rails well, at the cost of Redis as a single operational dependency.
- Redis holds all queue state, so persistence and failover of Redis bound job durability; advanced features sit in paid editions.

## Security and trust
- Sidekiq workers execute job classes with application privileges; authenticate Redis and protect the monitoring UI.
- Restrict Redis network access, authenticate the Sidekiq Web UI, and run workers with least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Sidekiq Pro and Enterprise feature boundaries and pricing were not verified in this record.
