---
schema_version: "2.0.0"
id: tech:hangfire
record_revision: 1
kind: library
name: "Hangfire"
aliases: []
summary: ".NET background job library providing scheduled, recurring, and continuation jobs with a monitoring dashboard over persistent storage."
primary_category: data-systems
subcategory: messaging-pipelines
tags: ["messaging", "workflows", "distributed-systems", "open-source"]
maintainer:
  name: "Hangfire"
  type: company
  url: "https://www.hangfire.io"
external_ids:
  context7_id: "/hangfireio/hangfire"
  github_repo: hangfireio/hangfire
links:
  official_site: "https://www.hangfire.io/"
  documentation: "https://docs.hangfire.io/"
  repository: "https://github.com/hangfireio/hangfire"
license:
  spdx: "LGPL-3.0-only"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "Hangfire core is LGPL-3.0 open source; Hangfire Pro modules are commercial and their terms were not verified here."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Open
      price_usd_month: 0
      summary: Free; always and forever. Includes Hangfire Core under LGPL 3.0 and commercial use.
    - name: Startup
      price_usd_month: null
      summary: $500 per organization per year; perpetual license.
    - name: Business
      price_usd_month: null
      summary: $1,500 per organization per year; perpetual license.
    - name: Enterprise
      price_usd_month: null
      summary: $4,500 per organization per year; perpetual license, with custom license terms available.
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["C#"]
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
  latest_stable: "1.8.25"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: null
fit:
  use_when:
    - {statement: ".NET applications needing persistent background, recurring, and delayed jobs with a dashboard for operations.", evidence_ids: ["ev-002"]}
    - {statement: "Services that want method-call job enqueueing with retries stored in SQL Server, PostgreSQL, or Redis without a separate broker.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need message-stream semantics, cross-language consumers, or durable workflow orchestration beyond Hangfire jobs.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Dashboard-visible persistent jobs simplify .NET background work, at the cost of polling storage and Hangfire-specific job serialization.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:wolverine, relation: alternative_to, status: conditional, conditions: "Both run .NET background work durably; Hangfire centers persistent jobs and a dashboard while Wolverine combines messaging handlers and scheduling.", evidence_ids: ["ev-002"]}
  - {target_id: tech:quartz-scheduler, relation: alternative_to, status: conditional, conditions: "Both schedule recurring background work; Hangfire centers persistent .NET jobs and a dashboard while Quartz centers clustered Java triggers.", evidence_ids: ["ev-002"]}
  - {target_id: tech:celery, relation: alternative_to, status: conditional, conditions: "Both execute durable background jobs; Hangfire targets .NET methods with a dashboard while Celery targets Python tasks over brokers.", evidence_ids: ["ev-002"]}
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage", "database_credentials"]
  trust_notes: "Hangfire dashboard exposes job controls; protect it with authorization middleware and store connection strings outside source control."
lock_in:
  level: medium
  notes: "LGPL core, but job payloads serialize .NET method calls and storage schemas shape migration to other schedulers."
evidence:
  - {id: ev-001, claim: "Hangfire GitHub repository publishes Hangfire core under the GNU LGPL version 3.", source_url: https://github.com/hangfireio/hangfire, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Hangfire documentation covers job types, recurring jobs, dashboards, storage, and security.", source_url: https://docs.hangfire.io/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms hangfireio/hangfire latest stable version 1.8.25 (accessed 2026-12-12).","source_url":"https://github.com/hangfireio/hangfire/releases/tag/v1.8.25","source_tier":"tier2_registry_advisory","version_scope":"1.8.25","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:hangfire: versions.tracked_majors (source: https://api.nuget.org/v3-flatcontainer/hangfire.aspnetcore/index.json).'
    source_url: https://api.nuget.org/v3-flatcontainer/hangfire.aspnetcore/index.json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:hangfire: pricing.tiers (source: https://www.hangfire.io/pricing).'
    source_url: https://www.hangfire.io/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Hangfire Pro feature licensing, pricing, and storage provider compatibility were not verified in this record."
spec:
  package_ecosystem: "NuGet"
  package_name: "Hangfire.AspNetCore"
  install_command: "dotnet add package Hangfire.AspNetCore"
  module_formats: ["nuget package"]
---

# Hangfire

## Overview
Hangfire is a .NET background job library that persists jobs in SQL Server, PostgreSQL, Redis, or other storage. Applications enqueue method calls as fire-and-forget, delayed, recurring, or continuation jobs, and workers poll storage while a dashboard shows job state.

## When to use
- .NET applications needing persistent background, recurring, and delayed jobs with a dashboard for operations.
- Services that want method-call job enqueueing with retries stored in SQL Server, PostgreSQL, or Redis without a separate broker.

## When to avoid
- You need message-stream semantics, cross-language consumers, or durable workflow orchestration beyond Hangfire jobs.

## Installation and setup
```bash
dotnet add package Hangfire.AspNetCore
```

## Configuration and usage
```csharp
builder.Services.AddHangfireServer();
BackgroundJob.Enqueue(() => Console.WriteLine("hello"));
RecurringJob.AddOrUpdate("daily-report", () => Console.WriteLine("report"), Cron.Daily);
```

## Limitations and trade-offs
- Dashboard-visible persistent jobs simplify .NET background work, at the cost of polling storage and Hangfire-specific job serialization.
- Hangfire polls its storage for due jobs, so high-frequency scheduling adds database load; job methods must remain serializable and idempotent.

## Security and trust
- Hangfire dashboard exposes job controls; protect it with authorization middleware and store connection strings outside source control.
- Restrict dashboard access to operators, scope storage credentials narrowly, and make job methods idempotent against retries.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Hangfire Pro feature licensing, pricing, and storage provider compatibility were not verified in this record.
