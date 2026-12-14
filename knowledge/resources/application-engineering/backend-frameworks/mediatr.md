---
schema_version: "2.0.0"
id: "tech:mediatr"
record_revision: 1
kind: "library"
name: "MediatR"
aliases: []
summary: "In-process .NET mediator library dispatching commands, queries, notifications, and events to handlers, commonly paired with CQRS-style application layers."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["typed", "messaging", "workflows"]
maintainer:
  name: "Lucky Penny Software"
  type: "company"
  url: "https://mediatr.io/"
external_ids:
  github_repo: "LuckyPennySoftware/MediatR"
  purl: "pkg:nuget/MediatR"
links:
  official_site: "https://mediatr.io/"
  documentation: "https://docs.mediatr.io/en/latest/"
  repository: "https://github.com/LuckyPennySoftware/MediatR"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/LuckyPennySoftware/MediatR/security/advisories"
license:
  spdx: RPL-1.5
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Version-dependent: MediatR 13.0.0+ uses a dual RPL-1.5/commercial licence model per the official site; earlier versions remain under their original MIT/Apache terms. Confirm entitlement before upgrading."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Community
      price_usd_month: 0
      summary: Free; unlimited developers and deployments. Eligibility restrictions apply.
    - name: Standard
      price_usd_month: 80
      summary: $80/month; team-based license for 1 to 10 developers, with unlimited deployments.
    - name: Professional
      price_usd_month: 150
      summary: $150/month; team-based license for 11 to 50 developers, with unlimited deployments.
    - name: Enterprise
      price_usd_month: 640
      summary: $640/month; team-based license for unlimited developers and deployments; includes priority bug fixes and priority email support.
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["C#"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "15.0.0"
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
      status: unknown
      released_at: null
    - major: '8'
      status: unknown
      released_at: null
    - major: '9'
      status: unknown
      released_at: null
    - major: '10'
      status: unknown
      released_at: null
    - major: '11'
      status: unknown
      released_at: null
    - major: '12'
      status: unknown
      released_at: null
    - major: '13'
      status: unknown
      released_at: null
    - major: '14'
      status: unknown
      released_at: null
    - major: '15'
      status: current
      released_at: null
fit:
  use_when:
    - {statement: "A .NET application layer dispatching commands, queries, and notifications to typed handlers in-process, often with pipeline behaviours for validation and logging.", evidence_ids: ["ev-002"]}
    - {statement: "You want request/response decoupling inside one service without a distributed broker or transport.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need durable cross-service delivery, outbox, or saga coordination; use a messaging/workflow framework instead.", evidence_ids: ["ev-002"]}
    - {statement: "Your organisation cannot accept the current MediatR licence terms for the version you pin.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Thin mediator dispatch simplifies handler wiring, at the cost of implicit indirection and licence/version risk on current releases.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:dotnet-runtime", relation: "requires", conditions: "MediatR is a .NET library distributed via NuGet and referenced from .NET applications.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:aspnet-core", relation: "works_with", conditions: "MediatR handlers are commonly registered in ASP.NET Core dependency injection and invoked from controllers or endpoints.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:masstransit", relation: "alternative_to", conditions: "Both route messages in .NET; MediatR is in-process dispatch only, MassTransit adds transports, consumers, sagas, and outbox.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "NuGet"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "MediatR dispatches in-process; validate requests in handlers/pipeline behaviours and never dispatch untrusted payloads to handlers without validation."
lock_in:
  level: "medium"
  notes: "Handler/pipeline conventions are portable when pinned to older MIT/Apache releases, but current licence terms and mediator patterns shape migration cost."
evidence:
  - {id: "ev-001", claim: "Official MediatR site states MediatR 13.0.0 and later use a dual RPL-1.5/commercial model, while earlier versions remain under their original MIT/Apache terms.", source_url: "https://mediatr.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official MediatR documentation covers installing MediatR via NuGet, registering handlers, and dispatching requests, commands, queries, and notifications.", source_url: "https://docs.mediatr.io/en/latest/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms LuckyPennySoftware/MediatR latest stable version 15.0.0 (accessed 2026-12-12).","source_url":"https://github.com/LuckyPennySoftware/MediatR/releases/tag/v15.0.0","source_tier":"tier2_registry_advisory","version_scope":"15.0.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Official site lists paid tier headings (Standard/Professional/Enterprise) with amounts such as $799/year, $1,499/year and $6,399/year, alongside an eligibility-based Community License described in the FAQ; no amount mapping…", "source_url": "https://mediatr.io/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:mediatr: versions.tracked_majors (source: https://api.nuget.org/v3-flatcontainer/mediatr/index.json).'
    source_url: https://api.nuget.org/v3-flatcontainer/mediatr/index.json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:mediatr: license.spdx (source: https://raw.githubusercontent.com/LuckyPennySoftware/MediatR/HEAD/LICENSE.md).'
    source_url: https://raw.githubusercontent.com/LuckyPennySoftware/MediatR/HEAD/LICENSE.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: context draft applied to tech:mediatr: pricing.tiers (source: https://mediatr.io/).'
    source_url: https://mediatr.io/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable MediatR version was not verified in this revision; versions.latest_stable is intentionally null."
  - "Current licence entitlement and pricing for a given MediatR version/client were not verified in this record; confirm on mediatr.io before upgrading past 12.x."
spec:
  package_ecosystem: "NuGet"
  package_name: "MediatR"
  install_command: "dotnet add package MediatR"
  module_formats: ["nuget package"]
  runtime_requirements: ".NET runtime"
  tree_shakeable: null
  typescript_types: null
  zero_dependencies: false
---

# MediatR

## Overview
MediatR is a simple in-process mediator implementation in .NET. It dispatches request/response messages — commands, queries, and notifications — to their handlers using C# generic variance, and supports pipeline behaviours around each dispatch.

## When to use
- .NET application layers wanting typed command/query/notification handlers without a broker.
- Services needing shared pipeline behaviours (validation, logging, transactions) around handlers.

## When to avoid
- Cross-service durability, outbox, or saga needs — MediatR does not provide transport or persistence.
- Teams unable to accept current MediatR licence terms for the version they pin.

## Installation and setup
```bash
dotnet add package MediatR
```

## Configuration and usage
Register MediatR and dispatch from application code:

```csharp
builder.Services.AddMediatR(cfg => cfg.RegisterServicesFromAssembly(typeof(Program).Assembly));

var result = await mediator.Send(new GetOrderByIdQuery(id));
```

## Limitations and trade-offs
- Dispatch is in-process only; no delivery guarantees across processes or restarts.
- Implicit dispatch adds indirection that must be documented for new maintainers.
- Licence terms changed in current releases (see Version notes); pin deliberately.

## Security and trust
- Handlers execute in-process with caller privileges; validate every request in handlers or pipeline behaviours.
- Treat notifications as untrusted internal events unless senders are authenticated and payloads validated.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`).
- Licence caution: the official site states MediatR 13.0.0+ is under a dual RPL-1.5/commercial model, while earlier versions remain under their original MIT/Apache terms. This record therefore claims no SPDX licence (`license.spdx: null`).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Current licence model is version-dependent (official site) | https://mediatr.io/ | 2026-12-11 |
| `ev-002` | Official docs cover NuGet install, handlers, and dispatch | https://docs.mediatr.io/en/latest/ | 2026-12-11 |

**Unknowns:** Exact latest stable MediatR version was not verified in this revision; versions.latest_stable is intentionally null. Current licence entitlement and pricing for a given MediatR version/client were not verified in this record; confirm on mediatr.io before upgrading past 12.x.
