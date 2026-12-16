---
schema_version: "2.0.0"
id: "resource:eshoponweb"
record_revision: 2
kind: "engineering_resource"
name: "eShopOnWeb (.NET reference app)"
aliases: ["eshoponweb", "eshop on web"]
summary: "Microsoft's reference ASP.NET Core e-commerce application demonstrating a modular monolith with clean architecture patterns."
primary_category: "engineering-resources"
subcategory: "reference-implementations"
tags: ["reference", "open-source", "fullstack"]
maintainer:
  name: "Microsoft .NET architecture team"
  type: "company"
  url: "https://github.com/dotnet-architecture"
external_ids:
  github_repo: "dotnet-architecture/eShopOnWeb"
links:
  official_site: null
  documentation: "https://learn.microsoft.com/dotnet/architecture/e-shop-on-web/"
  repository: "https://github.com/dotnet-architecture/eShopOnWeb"
  changelog: "https://github.com/dotnet-architecture/eShopOnWeb/releases"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source reference application from Microsoft's .NET architecture team."
  status: "verified"
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["C#", "SQL", "HTML"]
software_status:
  state: "active"
  note: "Reference ASP.NET Core monolith (modular/clean architecture, EF Core) published with a Microsoft Learn architecture series."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-16"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You learn ASP.NET Core architecture (modular monolith, clean layers, EF Core) from a complete runnable shop app.", evidence_ids: ["ev-002"]}
    - {statement: "You need a Microsoft-maintained sample codebase to copy structural patterns into a real .NET product.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need production hosting, payments, or enterprise scale out of the box; it is a reference sample, not a product.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is not .NET; the patterns transfer but the code does not.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Complete, documented .NET reference architecture, traded against sample-grade scope and monolith assumptions.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:aspnet-core", relation: "requires", conditions: "eShopOnWeb is built on ASP.NET Core with Razor Pages and EF Core persistence.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:dotnet-runtime", relation: "works_with", conditions: "The reference app targets the .NET runtime and its SDK toolchain.", status: "verified", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write", "database_load"]
  trust_notes: "Reference app includes sample auth/data code for learning; apply production hardening (secrets, authN/Z, logging) before any real deployment."
evidence:
  - {id: "ev-001", claim: "The official dotnet-architecture/eShopOnWeb repository publishes Microsoft's MIT-licensed eShopOnWeb reference application.", source_url: "https://github.com/dotnet-architecture/eShopOnWeb", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Microsoft Learn documents the eShopOnWeb architecture series describing the reference application's structure and patterns.", source_url: "https://learn.microsoft.com/dotnet/architecture/e-shop-on-web/", source_tier: "tier1_official_primary", version_scope: "current docs", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "The repository README is titled 'Microsoft eShopOnWeb ASP.NET Core Reference Application' and describes a sample powered by Microsoft demonstrating a single-process monolithic application.", source_url: "https://github.com/dotnet-architecture/eShopOnWeb/blob/main/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-16"}
  - {id: "ev-004", claim: "The repository LICENSE file is the MIT License, copyright .NET Foundation and Contributors.", source_url: "https://github.com/dotnet-architecture/eShopOnWeb/blob/main/LICENSE", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-16"}
unknowns:
  - "Exact .NET version/branch pinned by the main branch changes over time and was not pinned for this record on 2026-12-11; check the repository README."
spec:
  resource_subtype: "reference_app"
  format: "Complete ASP.NET Core reference application (modular monolith) with Microsoft Learn architecture documentation"
  intended_audience: ".NET/ASP.NET Core developers, solution architects, engineering teams adopting modular monoliths"
  standard_body: "Microsoft .NET architecture team"
---

# eShopOnWeb (.NET reference app)
## Overview
eShopOnWeb is Microsoft's reference e-commerce application built with ASP.NET Core. It demonstrates a modular monolith with clean-architecture layering (Core, Infrastructure, Web), Entity Framework Core persistence, and Razor Pages storefront flows (catalogue, basket, checkout sample), accompanied by a Microsoft Learn architecture series explaining each decision. It is designed as a copyable pattern source, not a deployable product.

## When to use
- You learn ASP.NET Core architecture (modular monolith, clean layers, EF Core) from a complete runnable shop app.
- You need a Microsoft-maintained sample codebase to copy structural patterns into a real .NET product.

## When to avoid
- You need production hosting, payments, or enterprise scale out of the box; it is a reference sample, not a product.
- Your stack is not .NET; the patterns transfer but the code does not.

## Installation and setup
Clone the repository and run it with the .NET SDK per its README (a local SQL/database provider is configured in the sample):

```bash
git clone https://github.com/dotnet-architecture/eShopOnWeb.git
cd eShopOnWeb
ls
```

## Configuration and usage
Restore/build and run the Web project, using the sample's documented database seeding/configuration for local runs:

```bash
dotnet run --project src/Web/Web.csproj
# confirm exact project path/commands in the README for your pinned branch
```

Read the Microsoft Learn eShopOnWeb series alongside the code: chapters map architecture decisions to concrete folders and classes.

## Limitations and trade-offs
- Sample scope: catalogue/basket demos omit real payment, fulfilment, and compliance concerns.
- Monolith-first design must be deliberately evolved if you later need service boundaries at scale.
- Reference code ages with .NET releases; pin a branch/commit when copying patterns.

## Security and trust
- Treat sample auth and configuration as illustrative, not hardened defaults, before any internet exposure.
- Never commit real connection strings, certificates, or secrets into a fork used for learning experiments.

## Version notes
- No numbered latest_stable release is recorded; pin the branch/commit and .NET version you based work on.
- Reference application code is MIT-licensed.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official eShopOnWeb repository and MIT licence | github.com | 2026-12-11 |
| `ev-002` | Microsoft Learn eShopOnWeb architecture documentation | learn.microsoft.com | 2026-12-11 |

**Unknowns:** Exact .NET version/branch pinned by the main branch changes over time and was not pinned for this record on 2026-12-11; check the repository README.
