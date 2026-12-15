---
schema_version: "2.0.0"
id: "tech:umbraco"
record_revision: 2
kind: "framework"
name: "Umbraco"
aliases: []
summary: ".NET content management system providing a backoffice, content types, media management, member handling, and Razor-templated websites plus delivery APIs."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["self-hosted", "fullstack", "ssr", "extensible", "components"]
maintainer: {name: "Umbraco HQ", type: "company", url: "https://umbraco.com"}
external_ids: {github_repo: "umbraco/Umbraco-CMS"}
links: {official_site: "https://umbraco.com", documentation: "https://docs.umbraco.com/", repository: "https://github.com/umbraco/Umbraco-CMS", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Umbraco offers commercial cloud and support plans alongside the open CMS; exact current terms were not verified in this record."
  status: "unknown"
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
  latest_stable: "19.0.0"
  lts: null
  tracked_majors:
    - major: "19"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You build .NET websites and want a mature backoffice, content types, media, and members without assembling a CMS yourself.", evidence_ids: ["ev-002"]}
    - {statement: "Your editors need structured content management while developers render Razor templates or consume delivery APIs.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your stack is JavaScript or PHP based; a CMS native to that ecosystem integrates more naturally.", evidence_ids: ["ev-002"]}
    - {statement: "You need a minimal headless-only API with no backoffice or templating layer.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Umbraco supplies a proven editorial backoffice on .NET, traded against .NET hosting operations and Umbraco-specific modelling.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:dotnet-runtime", relation: "requires", status: "verified", conditions: "Umbraco runs on the .NET runtime with a supported database and web server hosting.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wordpress", relation: "alternative_to", status: "conditional", conditions: "WordPress is a PHP CMS with themes and plugins; Umbraco is a .NET CMS built around content types, Razor, and its backoffice.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:drupal", relation: "alternative_to", conditions: "Both are content management systems; Umbraco is .NET-based while Drupal is PHP-based.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "NuGet"
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage", "database_credentials"]
  trust_notes: "Protect the Umbraco backoffice with strong accounts and roles, keep Umbraco and .NET patched, back up the database and media, and serve over HTTPS."
evidence:
  - {id: "ev-001", claim: "Umbraco CMS source is published in the umbraco/Umbraco-CMS repository; no SPDX licence is claimed in this record because licence terms were not verified here.", source_url: "https://github.com/umbraco/Umbraco-CMS", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Umbraco documentation covers the backoffice, content types and templates, media, members, routing, and the Delivery API on .NET.", source_url: "https://docs.umbraco.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official LICENSE.md file in umbraco/Umbraco-CMS states the MIT License terms.","source_url":"https://raw.githubusercontent.com/umbraco/Umbraco-CMS/main/LICENSE.md","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-15"}
  - {"id": "ev-004", "claim": "Latest stable version 19.0.0 confirmed via Official Umbraco CMS GitHub releases: '19.0.0' marked Latest (tag release-19.0.0; 19.0.0-rc* entries below it are release candidates). (accessed 2026-12-12).", "source_url": "https://github.com/umbraco/Umbraco-CMS/releases", "source_tier": "tier1_official_primary", "version_scope": "19.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Official pricing page states: Official site titles Umbraco CMS 'the flexible open-source .NET CMS'; no license name or price in highlights. (accessed 2026-12-12).", "source_url": "https://umbraco.com/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Umbraco releases."
  - "Current Umbraco licence and cloud plan terms were not verified in this revision."
spec:
  domain: "cms"
  primary_languages: ["C#"]
  rendering_or_execution_model: ".NET request-response CMS with Razor website rendering, backoffice UI, and Delivery API"
  install_command: "dotnet new umbraco -n MySite"
  routing_model: "content_node_routing"
  deployment_targets: ["linux", "windows", "azure", "cloud", "docker"]
  built_in_capabilities: ["backoffice", "content_types", "media_library", "members", "delivery_api", "razor_templates"]
  starter_cli: "dotnet new umbraco -n MySite"
---

# Umbraco

## Overview
Umbraco is a .NET content management system for building websites. Editors work in the Umbraco backoffice over content modelled with document types and properties, while developers render Razor templates, extend Umbraco with packages, or serve content through the Delivery API.

It suits .NET teams that want a mature editorial interface and structured content without adopting a PHP CMS.

## When to use
- You build .NET websites and want a mature backoffice, content types, media, and members without assembling a CMS yourself.
- Your editors need structured content management while developers render Razor templates or consume delivery APIs.

## When to avoid
- Your stack is JavaScript or PHP based; a CMS native to that ecosystem integrates more naturally.
- You need a minimal headless-only API with no backoffice or templating layer.

## Installation and setup
```bash
dotnet new umbraco -n MySite
```

## Configuration and usage
Compose an Umbraco application with backoffice, website, and Delivery API:

```csharp
var builder = WebApplication.CreateBuilder(args);

var umbraco = builder.CreateUmbracoBuilder()
    .AddBackOffice()
    .AddWebsite()
    .AddDeliveryApi()
    .Build();

var app = umbraco.Build();
app.Run();
```

## Limitations and trade-offs
- You operate .NET hosting, database, backups, and upgrades when self-hosting.
- Content-type and backoffice modelling is Umbraco-specific and shapes editorial architecture.
- Licence terms in this record are unverified; confirm terms for your deployment model.

## Security and trust
- Protect the Umbraco backoffice with strong accounts and roles, keep Umbraco and .NET patched, back up the database and media, and serve over HTTPS.
- Lock down backoffice users, review custom packages as trusted code, and patch Umbraco and .NET.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Umbraco releases major lines aligned with .NET LTS releases; pin a major and test upgrades in staging.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Umbraco CMS source is published in the umbraco/Umbraco-CMS repository; no SPDX licence is claimed in this record because licence terms were not verified here. | https://github.com/umbraco/Umbraco-CMS | 2026-12-11 |
| `ev-002` | Official Umbraco documentation covers the backoffice, content types and templates, media, members, routing, and the Delivery API on .NET. | https://docs.umbraco.com/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Umbraco releases. Current Umbraco licence and cloud plan terms were not verified in this revision.
