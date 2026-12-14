---
schema_version: "2.0.0"
id: "tech:orleans"
record_revision: 1
kind: "framework"
name: "Orleans (Microsoft)"
aliases: ["Microsoft Orleans", "Orleans"]
summary: "Distributed application framework for .NET based on the Virtual Actor Model, providing grains, clustering, persistence, and streaming for stateful services."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "distributed-systems", "runtime"]
maintainer: {name: "Microsoft", type: "company", url: "https://learn.microsoft.com/en-us/dotnet/orleans/overview"}
external_ids: {github_repo: "dotnet/orleans"}
links: {official_site: "https://learn.microsoft.com/en-us/dotnet/orleans/overview", documentation: null, repository: "https://github.com/dotnet/orleans", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["C#", "F#"]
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
  latest_stable: "10.4.2"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2015-02-06'
    - major: '2'
      status: eol
      released_at: '2018-03-28'
      snapshot_path: "knowledge/versions/tech-orleans/2.md"
      migration_url: "https://api.github.com/repos/dotnet/orleans/releases?per_page=100&page=1"
    - major: '3'
      status: unknown
      released_at: '2019-10-26'
    - major: '7'
      status: unknown
      released_at: '2022-11-08'
    - major: '8'
      status: unknown
      released_at: '2024-01-05'
    - major: '9'
      status: unknown
      released_at: '2024-11-14'
    - major: '10'
      status: current
      released_at: '2026-01-20'
fit:
  use_when:
    - {statement: "You build .NET distributed services whose stateful entities map naturally to grains with clustering, persistence, and timers/reminders.", evidence_ids: ["ev-002"]}
    - {statement: "You want Microsoft's Virtual Actor framework integrated with the .NET hosting and dependency-injection models.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a stateless HTTP API only; ASP.NET Core services are simpler without grain/cluster runtime concerns.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is Java/JVM or Go and introducing a .NET silo cluster would add a separate runtime platform.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Orleans simplifies distributed state via grains, traded against cluster operations, serialization, and grain-design discipline.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:dotnet-runtime", relation: "requires", status: "verified", conditions: "Orleans silos and clients are .NET applications built with the .NET SDK.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:aspnet-core", relation: "alternative_to", status: "conditional", conditions: "ASP.NET Core builds stateless HTTP services; Orleans builds clustered stateful grain applications, often hosted together.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "NuGet"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Secure cluster membership and client connections, never expose silo endpoints publicly, validate grain inputs, and patch Orleans/.NET promptly."
evidence:
  - {id: "ev-001", claim: "Orleans is distributed under the MIT License in the dotnet/orleans repository on GitHub.", source_url: "https://github.com/dotnet/orleans", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Microsoft Orleans documentation covers grains, silos, clustering, persistence, streaming, hosting, and configuration.", source_url: "https://learn.microsoft.com/en-us/dotnet/orleans/overview", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms dotnet/orleans latest stable version 10.4.2 (accessed 2026-12-12).","source_url":"https://github.com/dotnet/orleans/releases/tag/v10.4.2","source_tier":"tier2_registry_advisory","version_scope":"10.4.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:orleans: versions.tracked_majors (source: https://github.com/dotnet/orleans/releases).'
    source_url: https://github.com/dotnet/orleans/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/dotnet/orleans/releases?per_page=100&page=1). github releases dotnet/orleans: major 1 last tag v1.5.10 published 2019-10-10; major 7 first tag…'
    source_url: https://api.github.com/repos/dotnet/orleans/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable Orleans version was not verified in this revision; check the official Orleans releases."
  - "Exact .NET version floor for the adopted Orleans release was not pinned in this revision."
spec:
  domain: "distributed_stateful_services"
  primary_languages: ["C#", "F#"]
  rendering_or_execution_model: "Clustered silos hosting virtual-actor grains with location-transparent calls, persistence, timers, and streaming"
  install_command: "dotnet add package Microsoft.Orleans.Server"
  routing_model: "grain_identity_and_cluster_membership"
  deployment_targets: ["dotnet", "containers", "kubernetes", "cloud"]
  built_in_capabilities: ["virtual_actors_grains", "clustering", "persistence", "streaming", "timers_reminders", "transactions_option"]
  starter_cli: null
---

# Orleans (Microsoft)
## Overview
Orleans is Microsoft's distributed application framework for .NET, based on the Virtual Actor Model.
Application entities are grains: isolated, single-threaded objects identified by key, hosted in a cluster of silos with persistence, timers, reminders, and streaming.
Developers code against grain interfaces while Orleans handles placement and distribution.
## When to use
- .NET services with many stateful entities, such as sessions, carts, devices, or game actors.
- Systems needing clustered grain persistence, timers, and streaming built in.
## When to avoid
- Stateless HTTP APIs where ASP.NET Core without a grain cluster is sufficient.
- Non-.NET stacks where a separate silo runtime would be extra platform surface.
## Installation and setup
Add the Orleans server package to a .NET project:

```bash
dotnet add package Microsoft.Orleans.Server
```
## Configuration and usage
Host a local Orleans silo with the .NET generic host:

```csharp
using Microsoft.Extensions.Hosting;
using Orleans;

var host = Host.CreateDefaultBuilder(args)
    .UseOrleans(silo => silo.UseLocalhostClustering())
    .Build();
await host.RunAsync();
```

Define grain interfaces and classes for each stateful entity type.
## Limitations and trade-offs
- Grain design, serialization, and reentrancy rules must be modelled deliberately.
- Clustering, membership, and persistence providers are operational surface to run.
- Grain calls are distributed by default; chatty designs pay latency costs.
## Security and trust
- Secure cluster joining and client connections; never expose silo ports publicly.
- Validate grain method inputs and keep Orleans and .NET patched.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).
## Version notes
- Orleans majors track .NET releases; check the docs for the adopted .NET/Orleans pairing.
- Exact latest-stable versions are in Unknowns; pin Orleans packages together across silos/clients.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Orleans is distributed under the MIT License in the dotnet/orleans repository on GitHub. | https://github.com/dotnet/orleans | 2026-12-11 |
| `ev-002` | Microsoft Orleans documentation covers grains, silos, clustering, persistence, streaming, hosting, and configuration. | https://learn.microsoft.com/en-us/dotnet/orleans/overview | 2026-12-11 |

**Unknowns:** Exact latest stable Orleans version was not verified in this revision; check the official Orleans releases. Exact .NET version floor for the adopted Orleans release was not pinned in this revision.
