---
schema_version: "2.0.0"
id: tech:wolverine
record_revision: 1
kind: library
name: "Wolverine (.NET)"
aliases: ["Wolverine"]
summary: ".NET messaging and durable job framework combining handlers, message routing, sagas, and scheduled execution over supported transports."
primary_category: data-systems
subcategory: messaging-pipelines
tags: ["messaging", "workflows", "distributed-systems", "open-source"]
maintainer:
  name: "JasperFx"
  type: company
  url: "https://wolverinefx.net"
external_ids:
  context7_id: "/JasperFx/wolverine"
  github_repo: JasperFx/wolverine
links:
  official_site: "https://wolverinefx.net/"
  documentation: "https://wolverinefx.net/documentation/"
  repository: "https://github.com/JasperFx/wolverine"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Wolverine is MIT-licensed open source; JasperFx support offerings are billed separately."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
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
  latest_stable: "7.0.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: null
    - major: '1'
      status: unknown
      released_at: null
    - major: '2'
      status: unknown
      released_at: null
    - major: '3'
      status: unknown
      released_at: null
    - major: '4'
      status: unknown
      released_at: null
    - major: '5'
      status: unknown
      released_at: null
    - major: '6'
      status: unknown
      released_at: null
    - major: '7'
      status: current
      released_at: null
fit:
  use_when:
    - {statement: ".NET applications wanting handler-centric messaging, durable inbox and outbox, sagas, and scheduled jobs in one framework.", evidence_ids: ["ev-002"]}
    - {statement: "Teams modernizing background processing from Hangfire or raw queue consumers into Wolverine handlers.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a transport-only client with minimal conventions, or non-.NET workers that cannot adopt Wolverine handlers.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Handler and durable execution abstractions reduce plumbing, at the cost of JasperFx conventions and framework-specific persistence choices.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:masstransit, relation: alternative_to, status: conditional, conditions: "Both are .NET messaging frameworks; Wolverine combines messaging handlers and durable jobs while MassTransit centers transport middleware and sagas.", evidence_ids: ["ev-002"]}
  - {target_id: tech:hangfire, relation: alternative_to, status: conditional, conditions: "Both run .NET background work durably; Wolverine combines messaging handlers and scheduling while Hangfire centers job dashboards.", evidence_ids: ["ev-002"]}
  - {target_id: tech:rabbitmq, relation: works_with, status: conditional, conditions: "Wolverine supports RabbitMQ as a messaging transport for handlers alongside its supported broker transports.", evidence_ids: ["ev-002"]}
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Wolverine handlers run in-process and may persist messages; authenticate transports, validate incoming contracts, and scope database credentials."
lock_in:
  level: medium
  notes: "MIT-licensed, but handler discovery, sagas, and Wolverine persistence schemas shape migration to other .NET messaging frameworks."
evidence:
  - {id: ev-001, claim: "Wolverine GitHub repository publishes Wolverine under the MIT License.", source_url: https://github.com/JasperFx/wolverine, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Wolverine documentation covers handlers, messaging transports, sagas, durable jobs, and scheduled execution.", source_url: https://wolverinefx.net/documentation/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms JasperFx/wolverine latest stable version 7.0.1 (accessed 2026-12-12).","source_url":"https://github.com/JasperFx/wolverine/releases/tag/V7.0.1","source_tier":"tier2_registry_advisory","version_scope":"7.0.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:wolverine: versions.tracked_majors (source: https://api.nuget.org/v3-flatcontainer/wolverinefx/index.json).'
    source_url: https://api.nuget.org/v3-flatcontainer/wolverinefx/index.json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Wolverine transport and persistence provider compatibility per release was not verified in this record."
spec:
  package_ecosystem: "NuGet"
  package_name: "WolverineFx"
  install_command: "dotnet add package WolverineFx"
  module_formats: ["nuget package"]
---

# Wolverine (.NET)

## Overview
Wolverine is a .NET framework for messaging and durable job execution. Handlers are plain methods discovered by convention, and Wolverine adds routing, inbox and outbox persistence, sagas, and scheduled execution over configured transports.

## When to use
- .NET applications wanting handler-centric messaging, durable inbox and outbox, sagas, and scheduled jobs in one framework.
- Teams modernizing background processing from Hangfire or raw queue consumers into Wolverine handlers.

## When to avoid
- You need a transport-only client with minimal conventions, or non-.NET workers that cannot adopt Wolverine handlers.

## Installation and setup
```bash
dotnet add package WolverineFx
```

## Configuration and usage
```csharp
var builder = Host.CreateApplicationBuilder(args);
builder.AddWolverine();
// Handler convention: public record + handler method pair, discovered at startup.
```

## Limitations and trade-offs
- Handler and durable execution abstractions reduce plumbing, at the cost of JasperFx conventions and framework-specific persistence choices.
- Framework conventions for handler discovery and durable storage are opinionated; adopting inbox and scheduling guarantees means adopting Wolverine persistence.

## Security and trust
- Wolverine handlers run in-process and may persist messages; authenticate transports, validate incoming contracts, and scope database credentials.
- Authenticate to the broker with least-privilege credentials and run handlers with only the database access they require.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Wolverine transport and persistence provider compatibility per release was not verified in this record.
