---
schema_version: "2.0.0"
id: tech:quartz-scheduler
record_revision: 1
kind: library
name: "Quartz Scheduler"
aliases: ["Quartz"]
summary: "Java job scheduling library providing persistent triggers, calendars, clusters, and job stores for scheduled and recurring background work."
primary_category: data-systems
subcategory: messaging-pipelines
tags: ["java", "messaging", "workflows", "open-source", "distributed-systems"]
maintainer:
  name: "Quartz Scheduler community"
  type: community
  url: "https://www.quartz-scheduler.org"
external_ids:
  github_repo: quartz-scheduler/quartz
links:
  official_site: "https://www.quartz-scheduler.org/"
  documentation: "https://www.quartz-scheduler.org/documentation/"
  repository: "https://github.com/quartz-scheduler/quartz"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Quartz Scheduler is Apache-2.0 open source; job stores and hosting infrastructure are operated separately."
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
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "2.5.2"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2010-02-10"
    - major: '2'
      status: current
      released_at: "2011-03-28"
fit:
  use_when:
    - {statement: "Java and JVM applications needing clustered cron triggers, calendars, misfire policies, and persistent job stores.", evidence_ids: ["ev-002"]}
    - {statement: ".NET services using the separate Quartz.NET port for trigger-based scheduling compatible with Quartz concepts.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a hosted scheduler UI, cross-language durable workflows, or simple in-process timers without a job store.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Quartz triggers and clustering fit enterprise scheduling, at the cost of job-store schema, threading, and misfire configuration complexity.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:hangfire, relation: alternative_to, status: conditional, conditions: "Both schedule recurring background work; Quartz is an embeddable Java trigger library while Hangfire centers persistent .NET jobs and a dashboard.", evidence_ids: ["ev-002"]}
  - {target_id: tech:airflow, relation: alternative_to, status: conditional, conditions: "Both schedule recurring work; Quartz is an embeddable Java trigger library while Airflow is a Python workflow platform with a scheduler service.", evidence_ids: ["ev-002"]}
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Quartz jobs execute in-process with application privileges; protect the job store, validate job data maps, and restrict scheduler administration."
lock_in:
  level: low
  notes: "Apache-2.0 library with JDBC job stores; trigger definitions and calendars migrate to other schedulers with rewriting."
evidence:
  - {id: ev-001, claim: "Quartz Scheduler GitHub repository publishes Quartz under the Apache License 2.0.", source_url: https://github.com/quartz-scheduler/quartz, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Quartz documentation covers schedulers, triggers, calendars, job stores, and clustering.", source_url: https://www.quartz-scheduler.org/documentation/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms quartz-scheduler/quartz latest stable version 2.5.2 (accessed 2026-12-12).","source_url":"https://github.com/quartz-scheduler/quartz/releases/tag/v2.5.2","source_tier":"tier2_registry_advisory","version_scope":"2.5.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:quartz-scheduler: versions.tracked_majors (source: https://search.maven.org/solrsearch/select?q=g:org.quartz-scheduler+AND+a:quartz&core=gav&rows=200&wt=json).'
    source_url: https://search.maven.org/solrsearch/select?q=g:org.quartz-scheduler+AND+a:quartz&core=gav&rows=200&wt=json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Name disambiguation: tech:quartz is the separate Quartz static-site generator record; this scheduler record uses tech:quartz-scheduler to keep IDs unique."
  - "Quartz.NET port version alignment with Java Quartz releases was not verified in this record."
spec:
  package_ecosystem: "Maven Central"
  package_name: "org.quartz-scheduler:quartz"
  install_command: "mvn dependency:get -Dartifact=org.quartz-scheduler:quartz"
  module_formats: ["jar"]
---

# Quartz Scheduler

## Overview
Quartz Scheduler is a Java library for scheduling jobs with triggers. Cron, calendar, and simple triggers fire JobDetail instances through a thread pool, with JDBC or in-memory job stores and clustering for clustered JVM deployments. Quartz.NET is a separate .NET port maintained as its own project.

## When to use
- Java and JVM applications needing clustered cron triggers, calendars, misfire policies, and persistent job stores.
- .NET services using the separate Quartz.NET port for trigger-based scheduling compatible with Quartz concepts.

## When to avoid
- You need a hosted scheduler UI, cross-language durable workflows, or simple in-process timers without a job store.

## Installation and setup
```bash
mvn dependency:get -Dartifact=org.quartz-scheduler:quartz
```

## Configuration and usage
```java
JobDetail job = JobBuilder.newJob(ReportJob.class).withIdentity("daily").build();
Trigger trigger = TriggerBuilder.newTrigger()
    .withSchedule(CronScheduleBuilder.cronSchedule("0 0 6 * * ?")).build();
scheduler.scheduleJob(job, trigger);
```

## Limitations and trade-offs
- Quartz triggers and clustering fit enterprise scheduling, at the cost of job-store schema, threading, and misfire configuration complexity.
- Quartz provides triggers, not durable workflow orchestration; long-running multi-step processes need an external workflow engine or idempotent job design.

## Security and trust
- Quartz jobs execute in-process with application privileges; protect the job store, validate job data maps, and restrict scheduler administration.
- Run Quartz as trusted in-process code; scope job-store credentials narrowly and validate all job inputs.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- ID disambiguation: `tech:quartz` already denotes the Quartz static-site generator, so this scheduler record uses `tech:quartz-scheduler`.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Name disambiguation: tech:quartz is the separate Quartz static-site generator record; this scheduler record uses tech:quartz-scheduler to keep IDs unique. Quartz.NET port version alignment with Java Quartz releases was not verified in this record.
