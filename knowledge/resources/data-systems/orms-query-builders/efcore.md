---
schema_version: "2.0.0"
id: tech:efcore
record_revision: 2
kind: library
name: "EF Core"
aliases: ["Entity Framework Core"]
summary: "Microsoft .NET object-relational mapper providing LINQ queries, code-first models, migrations, and multiple database providers."
primary_category: data-systems
subcategory: orms-query-builders
tags: ["orm", "sql", "open-source", "typed"]
maintainer:
  name: "Microsoft"
  type: company
  url: "https://dotnet.microsoft.com/"
external_ids:
  context7_id: "/dotnet/efcore"
  github_repo: dotnet/efcore
links:
  official_site: "https://learn.microsoft.com/ef/core/"
  documentation: "https://learn.microsoft.com/en-us/ef/core/"
  repository: "https://github.com/dotnet/efcore"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "EF Core is MIT-licensed open source from Microsoft; database servers and providers are separate."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["C#", ".NET"]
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
  latest_stable: "10.0.16"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: null
    - major: '2'
      status: unknown
      released_at: null
    - major: '3'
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
      status: current
      released_at: null
fit:
  use_when:
    - {statement: ".NET applications need a first-party ORM with LINQ querying and code-first migrations.", evidence_ids: ["ev-002"]}
    - {statement: "One codebase must target several relational providers through EF Core provider packages.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your stack is not .NET, or you want micro-ORM control with hand-written SQL everywhere.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Provider breadth and migrations are convenient, while DbContext lifetime, change tracking, and LINQ translation need deliberate design.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: works_with, status: conditional, conditions: "EF Core connects to PostgreSQL through the Npgsql provider package.", evidence_ids: ["ev-002"]}
  - {target_id: tech:sqlalchemy, relation: alternative_to, status: conditional, conditions: "Both are full ORMs with migrations; EF Core serves .NET LINQ applications while SQLAlchemy serves Python.", evidence_ids: ["ev-002"]}
  - target_id: "tech:sqlite"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "EF Core works with SQLite through its listed database provider."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "database_credentials"]
  trust_notes: "EF Core runs in-process with database credentials; compose queries with LINQ parameters and keep connection strings in secret storage."
lock_in:
  level: medium
  notes: "MIT library, but DbContext models, migrations, and provider-specific SQL shape the application data layer."
evidence:
  - {id: ev-001, claim: "EF Core GitHub repository publishes Entity Framework Core under the MIT License.", source_url: "https://github.com/dotnet/efcore", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official EF Core documentation covers DbContext models, LINQ queries, providers, and migrations.", source_url: "https://learn.microsoft.com/en-us/ef/core/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official dotnet/efcore release v10.0.16 confirms latest stable version 10.0.16.", source_url: "https://github.com/dotnet/efcore/releases/tag/v10.0.16", source_tier: "tier1_official_primary", version_scope: "10.0.16", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official dotnet/efcore releases page publishes the 10.x release history used for tracked majors."
    source_url: "https://github.com/dotnet/efcore/releases"
    source_tier: "tier1_official_primary"
    version_scope: "10.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official EF Core database providers documentation lists a SQLite provider for SQLite 3.46.1 onwards among the EF Core providers."
    source_url: "https://learn.microsoft.com/en-us/ef/core/providers/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "EF Core provider support matrices per .NET release were not verified in this record."
spec:
  package_ecosystem: "NuGet"
  package_name: "Microsoft.EntityFrameworkCore"
  install_command: "dotnet add package Microsoft.EntityFrameworkCore"
  module_formats: ["nuget_package"]
---

# EF Core

## Overview
EF Core is Microsoft's .NET object-relational mapper. A DbContext describes entities and relationships in C#, LINQ queries translate to provider SQL, and the migrations tooling evolves databases from model changes across SQL Server, PostgreSQL, SQLite, and other providers.

## When to use
- .NET applications need a first-party ORM with LINQ querying and code-first migrations.
- One codebase must target several relational providers through EF Core provider packages.

## When to avoid
- Your stack is not .NET, or you want micro-ORM control with hand-written SQL everywhere.

## Installation and setup
```bash
dotnet add package Microsoft.EntityFrameworkCore
```

## Configuration and usage
```csharp
using Microsoft.EntityFrameworkCore;

public class Order { public long Id { get; set; } public long CustomerId { get; set; } public decimal Amount { get; set; } }

public class AppDb : DbContext {
    public DbSet<Order> Orders => Set<Order>();
}
```

## Limitations and trade-offs
- Provider breadth and migrations are convenient, while DbContext lifetime, change tracking, and LINQ translation need deliberate design.
- Tracking queries, client evaluation, and provider translation gaps must be watched; not every LINQ shape reaches the database as SQL.

## Security and trust
- EF Core runs in-process with database credentials; compose queries with LINQ parameters and keep connection strings in secret storage.
- Never interpolate untrusted values into SQL; let EF Core parameterize queries and use least-privilege database users.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. EF Core provider support matrices per .NET release were not verified in this record.
