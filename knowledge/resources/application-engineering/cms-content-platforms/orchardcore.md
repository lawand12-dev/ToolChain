---
schema_version: "2.0.0"
id: "tech:orchardcore"
record_revision: 2
kind: "framework"
name: "Orchard Core"
aliases: ["OrchardCore"]
summary: "Modular ASP.NET Core CMS framework for building headless and traditional websites with recipes, content parts, workflows, and multi-tenancy on .NET."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["self-hosted", "open-source", "extensible", "fullstack", "api-first"]
maintainer: {name: "OrchardCore contributors", type: "community", url: "https://orchardcore.net"}
external_ids: {github_repo: "OrchardCMS/OrchardCore"}
links: {official_site: "https://orchardcore.net", documentation: "https://docs.orchardcore.net/", repository: "https://github.com/OrchardCMS/OrchardCore", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["C#"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.0.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2021-07-22"
    - major: '2'
      status: unknown
      released_at: "2024-09-09"
    - major: '3'
      status: current
      released_at: "2026-06-18"
fit:
  use_when:
    - {statement: "Building .NET websites or headless content APIs that need modular content parts, themes/modules, recipes, and multi-tenancy on ASP.NET Core.", evidence_ids: ["ev-002"]}
    - {statement: "Enterprise content platforms where C# teams want CMS capabilities integrated into a .NET application.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "PHP/JavaScript-only teams without .NET hosting expertise.", evidence_ids: ["ev-002"]}
    - {statement: "Simple blogs where a lighter CMS or static generator is enough.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Orchard Core's module/recipe model is powerful for .NET platforms, traded against .NET operations and Orchard-specific content modeling.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:aspnet-core", relation: "works_with", status: "verified", conditions: "Orchard Core is an ASP.NET Core CMS framework built from modules running on ASP.NET Core.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wordpress", relation: "alternative_to", status: "conditional", conditions: "WordPress is a PHP publishing CMS with a theme/plugin ecosystem; Orchard Core is a modular .NET CMS framework for traditional and headless sites.", evidence_ids: ["ev-002"]}
  - target_id: "tech:postgresql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Orchard Core supports PostgreSQL as its relational database when PostgreSQL is selected as the database provider."
    status: "conditional"
    evidence_ids: ["ev-005"]
security:
  execution_model: "network_service"
  osv_ecosystem: "NuGet"
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Orchard Core modules execute .NET code on the server: patch Orchard Core and NuGet dependencies, restrict admin/tenant access, and back up content stores and media."
evidence:
  - {id: "ev-001", claim: "Orchard Core is distributed under the BSD-3-Clause license in the OrchardCMS/OrchardCore repository on GitHub.", source_url: "https://github.com/OrchardCMS/OrchardCore/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Orchard Core documentation covers installation, recipes, content parts, themes/modules, Liquid/Razor templates, APIs, and multi-tenancy.", source_url: "https://docs.orchardcore.net/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official OrchardCMS/OrchardCore release v3.0.1 confirms latest stable version 3.0.1.", source_url: "https://github.com/OrchardCMS/OrchardCore/releases/tag/v3.0.1", source_tier: "tier1_official_primary", version_scope: "3.0.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official OrchardCMS/OrchardCore releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/OrchardCMS/OrchardCore/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Orchard Core documentation lists PostgreSQL among its supported databases alongside SQL Server, MySQL, MariaDB, and SQLite."
    source_url: "https://docs.orchardcore.net/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Orchard Core releases."
  - "Orchard Core module ecosystem maintenance per module was not pinned here."
spec:
  domain: "cms"
  primary_languages: ["C#"]
  rendering_or_execution_model: "ASP.NET Core modular CMS with Razor/Liquid themes and headless APIs"
  install_command: "Download an Orchard Core release and run it with the .NET runtime (see official docs)"
  routing_model: "template_routing"
  deployment_targets: ["linux", "windows", "macos", "docker", "cloud"]
  built_in_capabilities: ["content_parts", "recipes", "multi_tenancy", "headless_apis", "workflows"]
  starter_cli: null
---

# Orchard Core

## Overview
Orchard Core is a modular CMS framework for ASP.NET Core. Sites are assembled from modules and themes, content is modeled with content types and parts, and recipes can provision whole sites. The same core serves traditional themed pages and headless content APIs, including multi-tenant deployments.

## When to use
- .NET content platforms needing modular, multi-tenant CMS capabilities.
- Headless content APIs coupled to ASP.NET Core applications.

## When to avoid
- Non-.NET households/stacks and simple content sites overkill.
- Teams unwilling to operate .NET hosting, upgrades, and module governance.

## Installation and setup
Download an Orchard Core release for the .NET runtime and run the site (see official getting-started docs):
```bash
# Download an Orchard Core release from https://orchardcore.net/ / GitHub releases, then:
dotnet run --project ./OrchardCore.Cms.Web
```

## Configuration and usage
Render a content item field with a Liquid template:

```html
<h1>{{ Model.ContentItem.DisplayText }}</h1>
<div>{{ Model.ContentItem.Content.BodyPart.Text }}</div>
```

## Limitations and trade-offs
- .NET hosting and upgrade operations are required when self-hosting.
- Orchard content-part/recipe modeling is framework-specific expertise.
- Module quality/maintenance varies across the third-party ecosystem.

## Security and trust
- Patch Orchard Core and NuGet modules, and scope tenant/admin permissions tightly.
- Validate/escape content in Razor/Liquid templates by output context.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Orchard Core versions on .NET-aligned lines; pin Orchard Core and .NET majors together and test recipe/module upgrades in staging.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Orchard Core is distributed under the BSD-3-Clause license in the OrchardCMS/OrchardCore repository on GitHub. | https://github.com/OrchardCMS/OrchardCore/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Orchard Core documentation covers installation, recipes, content parts, themes/modules, Liquid/Razor templates, APIs, and multi-tenancy. | https://docs.orchardcore.net/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Orchard Core releases. Orchard Core module ecosystem maintenance per module was not pinned here.
