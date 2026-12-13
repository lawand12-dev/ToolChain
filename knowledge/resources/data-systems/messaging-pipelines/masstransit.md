---
schema_version: "2.0.0"
id: tech:masstransit
record_revision: 1
kind: library
name: "MassTransit"
aliases: []
summary: ".NET messaging framework providing consumers, sagas, outbox patterns, and retries over RabbitMQ, Azure Service Bus, Kafka, and other transports."
primary_category: data-systems
subcategory: messaging-pipelines
tags: ["messaging", "workflows", "distributed-systems", "open-source"]
maintainer:
  name: "MassTransit contributors"
  type: community
  url: "https://masstransit-project.com"
external_ids:
  context7_id: "/MassTransit/MassTransit"
  github_repo: MassTransit/MassTransit
links:
  official_site: "https://masstransit-project.com/"
  documentation: "https://masstransit-project.com/documentation/"
  repository: "https://github.com/MassTransit/MassTransit"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "MassTransit is Apache-2.0 open source; brokers and cloud transports are operated and billed separately."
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
  latest_stable: "9.3.0"
  lts: null
  tracked_majors:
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
      status: unknown
      released_at: null
    - major: '8'
      status: unknown
      released_at: null
    - major: '9'
      status: current
      released_at: null
fit:
  use_when:
    - {statement: ".NET services needing typed message consumers, retry policies, sagas, and transactional outbox over enterprise message transports.", evidence_ids: ["ev-002"]}
    - {statement: "Distributed workflows where MassTransit middleware must standardize errors, scheduling, and observability across services.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a lightweight queue client, non-.NET workers, or durable workflow orchestration rather than messaging middleware.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Rich consumer and saga abstractions speed .NET messaging, at the cost of framework conventions and transport-specific configuration.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:rabbitmq, relation: works_with, status: conditional, conditions: "MassTransit commonly uses RabbitMQ as its default transport for topics, exchanges, and message delivery.", evidence_ids: ["ev-002"]}
  - {target_id: tech:wolverine, relation: alternative_to, status: conditional, conditions: "Both are .NET messaging frameworks; MassTransit is transport-centric middleware while Wolverine combines messaging with durable job execution.", evidence_ids: ["ev-002"]}
  - {target_id: tech:kafka, relation: works_with, status: conditional, conditions: "MassTransit provides a Kafka transport for publishing and consuming events alongside its queue transports.", evidence_ids: ["ev-002"]}
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "MassTransit consumers execute handler code in-process; authenticate to the transport, validate message contracts, and avoid logging payload secrets."
lock_in:
  level: medium
  notes: "Apache-2.0 framework, but consumer conventions, sagas, and transport topology shape rewriting to another messaging stack."
evidence:
  - {id: ev-001, claim: "MassTransit GitHub repository publishes MassTransit under the Apache License 2.0.", source_url: https://github.com/MassTransit/MassTransit, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official MassTransit documentation covers buses, consumers, sagas, outbox, retries, and transports.", source_url: https://masstransit-project.com/documentation/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 9.3.0 confirmed via NuGet MassTransit package page: default/stable version 9.3.0 ('newer prerelease version available' noted separately). (accessed 2026-12-12).", "source_url": "https://www.nuget.org/packages/MassTransit", "source_tier": "tier1_official_primary", "version_scope": "9.3.0", "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:masstransit: versions.tracked_majors (source: https://api.nuget.org/v3-flatcontainer/masstransit/index.json).'
    source_url: https://api.nuget.org/v3-flatcontainer/masstransit/index.json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "MassTransit transport feature parity and version upgrade guidance were not verified in this record."
spec:
  package_ecosystem: "NuGet"
  package_name: "MassTransit"
  install_command: "dotnet add package MassTransit"
  module_formats: ["nuget package"]
---

# MassTransit

## Overview
MassTransit is a .NET messaging framework built around typed consumers and message contracts. It adds middleware for retries, sagas, scheduling, and the transactional outbox over transports such as RabbitMQ, Azure Service Bus, and Kafka.

## When to use
- .NET services needing typed message consumers, retry policies, sagas, and transactional outbox over enterprise message transports.
- Distributed workflows where MassTransit middleware must standardize errors, scheduling, and observability across services.

## When to avoid
- You need a lightweight queue client, non-.NET workers, or durable workflow orchestration rather than messaging middleware.

## Installation and setup
```bash
dotnet add package MassTransit.RabbitMQ
```

## Configuration and usage
```csharp
builder.Services.AddMassTransit(x =>
{
    x.UsingRabbitMq((ctx, cfg) => cfg.Host("rabbitmq://localhost"));
});
```

## Limitations and trade-offs
- Rich consumer and saga abstractions speed .NET messaging, at the cost of framework conventions and transport-specific configuration.
- A transport package such as MassTransit.RabbitMQ must be added for concrete broker wiring beyond the core MassTransit package.

## Security and trust
- MassTransit consumers execute handler code in-process; authenticate to the transport, validate message contracts, and avoid logging payload secrets.
- Authenticate to the broker with least-privilege credentials; never deserialize untrusted payloads beyond validated message contracts.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. MassTransit transport feature parity and version upgrade guidance were not verified in this record.
