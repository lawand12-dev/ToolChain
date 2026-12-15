---
schema_version: "2.0.0"
id: "tech:aspnet-core"
record_revision: 2
kind: "framework"
name: "ASP.NET Core"
aliases: ["ASP.NET", "ASP.NET Core"]
summary: "Cross-platform .NET web framework for HTTP APIs and server-rendered apps with routing, dependency injection, middleware, and OpenAPI support."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "http-framework", "api-first", "typed", "routing", "cross-platform"]
maintainer: {name: "Microsoft", type: "company", url: "https://dotnet.microsoft.com"}
external_ids: {github_repo: "dotnet/aspnetcore", context7_id: "/dotnet/aspnetcore"}
links:
  official_site: "https://dotnet.microsoft.com/apps/aspnet"
  documentation: "https://learn.microsoft.com/en-us/aspnet/core/"
  repository: "https://github.com/dotnet/aspnetcore"
  changelog: "https://github.com/dotnet/aspnetcore/releases"
  security_advisories: "https://github.com/dotnet/aspnetcore/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source .NET web framework."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["C#"]
software_status:
  state: "active"
  note: ".NET releases annually; ASP.NET Core ships with the .NET SDK."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "major_minor"
  latest_stable: "10.0.16"
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2016-06-27'
    - major: '2'
      status: eol
      released_at: '2017-08-14'
      snapshot_path: "knowledge/versions/tech-aspnet-core/2.md"
      migration_url: "https://api.github.com/repos/dotnet/aspnetcore/releases?per_page=100&page=1"
    - major: '3'
      status: eol
      released_at: '2019-09-23'
      snapshot_path: "knowledge/versions/tech-aspnet-core/3.md"
      migration_url: "https://api.github.com/repos/dotnet/aspnetcore/releases?per_page=100&page=1"
    - major: '5'
      status: eol
      released_at: '2020-11-10'
      snapshot_path: "knowledge/versions/tech-aspnet-core/5.md"
      migration_url: "https://api.github.com/repos/dotnet/aspnetcore/releases?per_page=100&page=1"
    - major: '6'
      status: unknown
      released_at: '2021-11-08'
    - major: '7'
      status: unknown
      released_at: '2022-11-08'
    - major: '8'
      status: unknown
      released_at: '2023-11-14'
    - major: '9'
      status: unknown
      released_at: '2024-11-12'
    - major: '10'
      status: current
      released_at: '2025-11-11'
fit:
  use_when:
    - {statement: "You are building ASP.NET Core Web APIs, Minimal APIs, or Blazor/server-rendered .NET applications inside the Microsoft ecosystem.", evidence_ids: ["ev-002"]}
    - {statement: "You want built-in dependency injection, middleware, configuration, logging, and Identity integration in one runtime.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your stack is Python, Go, or TypeScript and introducing a .NET service would add a separate runtime and operational model.", evidence_ids: ["ev-002"]}
    - {statement: "You need a tiny edge-isolate function and prefer an edge-native JavaScript runtime over a server process.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "ASP.NET Core integrates deeply with the .NET SDK and hosting model, which speeds Microsoft-stack work but couples deployment to that toolchain.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:postgresql", relation: "works_with", conditions: "ASP.NET Core backends commonly use Entity Framework Core with PostgreSQL or another relational provider.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: "tech:dotnet-runtime"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "ASP.NET Core apps run on the .NET runtime."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "ASP.NET Core apps can be containerized and run in Docker containers with .NET Docker images."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "NuGet"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Configure HTTPS, authentication middleware, and data-protection keys deliberately; patch .NET servicing updates promptly."
evidence:
  - id: "ev-001"
    claim: "ASP.NET Core is distributed under the MIT License in the dotnet/aspnetcore repository."
    source_url: "https://github.com/dotnet/aspnetcore"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Microsoft ASP.NET Core documentation covers Web API, routing, middleware, dependency injection, and hosting."
    source_url: "https://learn.microsoft.com/en-us/aspnet/core/web-api/"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official dotnet/aspnetcore release v10.0.16 confirms latest stable version 10.0.16."
    source_url: "https://github.com/dotnet/aspnetcore/releases/tag/v10.0.16"
    source_tier: "tier1_official_primary"
    version_scope: "10.0.16"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official dotnet/aspnetcore releases page publishes the 10.x release history used for tracked majors."
    source_url: "https://github.com/dotnet/aspnetcore/releases"
    source_tier: "tier1_official_primary"
    version_scope: "10.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official dotnet/aspnetcore releases page lists versioned ASP.NET Core releases."
    source_url: "https://github.com/dotnet/aspnetcore/releases"
    source_tier: "tier1_official_primary"
    version_scope: "10.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Microsoft Learn overview describes ASP.NET Core as a cross-platform framework for building web apps and services on .NET."
    source_url: "https://learn.microsoft.com/en-us/aspnet/core/introduction-to-aspnet-core"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Microsoft Learn documents running an ASP.NET Core app in Docker containers by building .NET Docker images."
    source_url: "https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/docker/building-net-docker-images"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns: []
spec:
  domain: "http_web_backend"
  primary_languages: ["C#"]
  rendering_or_execution_model: "Kestrel HTTP server with middleware pipeline (Minimal APIs / MVC / Blazor)"
  install_command: "dotnet new webapi -n MyApi"
  routing_model: "attribute_and_minimal_api_endpoint_routing"
  deployment_targets: ["kestrel", "docker", "azure_app_service", "kubernetes"]
  built_in_capabilities: ["dependency_injection", "middleware", "routing", "openapi", "identity", "blazor"]
  starter_cli: "dotnet new"
---

# ASP.NET Core

## Overview
ASP.NET Core is Microsoft's cross-platform web framework for .NET. Applications choose Minimal APIs, MVC controllers, Razor Pages, or Blazor, and compose routing, middleware, dependency injection, configuration, logging, and authentication around the Kestrel server or another hosting model.

## When to use
- .NET APIs and enterprise backends where C#, Entity Framework Core, and Azure hosting are already standard.
- Teams wanting built-in dependency injection, Identity, and OpenAPI generation in one framework.

## When to avoid
- Polyglot TypeScript or Python stacks where a new .NET runtime adds operational surface.
- Static content sites that need no server runtime.

## Installation and setup
With the .NET SDK installed, scaffold a Web API project:

```bash
dotnet new webapi -n MyApi
cd MyApi
dotnet run
```

## Configuration and usage
Map a Minimal API endpoint in `Program.cs`:

```csharp
var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();
app.MapGet("/health", () => Results.Ok(new { ok = true }));
app.Run();
```

## Limitations and trade-offs
- Great fit inside .NET; outside that ecosystem the SDK and hosting conventions are additional moving parts.
- Correct middleware ordering and authentication setup are security-critical and easy to misconfigure.

## Security and trust
- Require HTTPS, use authentication/authorization middleware before endpoints, and protect data-protection keys in production.
- Keep the .NET runtime serviced and review advisories at the ASP.NET Core repository.

## Version notes
- ASP.NET Core versions track .NET annual releases; check the .NET support policy for LTS versus current releases.
- API surface differs between Minimal APIs and MVC; pick one style per project and review upgrade breaking changes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license | https://github.com/dotnet/aspnetcore | 2026-12-11 |
| `ev-002` | Microsoft ASP.NET Core Web API docs | https://learn.microsoft.com/en-us/aspnet/core/web-api/ | 2026-12-11 |

**Unknowns:** Exact latest stable .NET version was not verified in this revision; check the .NET downloads and release notes.
