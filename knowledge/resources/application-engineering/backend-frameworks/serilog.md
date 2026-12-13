---
schema_version: "2.0.0"
id: "tech:serilog"
record_revision: 1
kind: "library"
name: "Serilog"
aliases: []
summary: "Structured logging library for .NET providing context-rich events, enrichment, and pluggable sinks for files, consoles, and remote collectors."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "observability"]
maintainer:
  name: "Serilog Contributors"
  type: "community"
  url: "https://serilog.net/"
external_ids:
  github_repo: "serilog/serilog"
  purl: "pkg:nuget/Serilog"
links:
  official_site: "https://serilog.net/"
  documentation: null
  repository: "https://github.com/serilog/serilog"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/serilog/serilog/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source .NET library; external log collectors and cloud logging services are billed separately if used."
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
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.4.2"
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
      status: current
      released_at: null
fit:
  use_when:
    - {statement: "A .NET service needs structured, levelled logging with scopes/context enrichment and sinks beyond the console.", evidence_ids: ["ev-002"]}
    - {statement: "You want the same Serilog API across local development, containers, and cloud log collectors via sink packages.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You only need framework-default console logging and do not want sink/configuration surface to operate.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Rich structured events and dozens of sinks speed .NET observability, at the cost of sink vetting and configuration discipline.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:dotnet-runtime", relation: "requires", conditions: "Serilog is a .NET library distributed via NuGet and referenced from .NET applications.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:aspnet-core", relation: "works_with", conditions: "Serilog integrates with ASP.NET Core hosting/logging so web requests log structured events with request context.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:opentelemetry", relation: "works_with", conditions: "Serilog structured logs can be shipped alongside OpenTelemetry traces/metrics to correlate events with traces by correlation id.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "NuGet"
  openssf_scorecard: null
  permissions_required: ["filesystem_write", "network_socket"]
  trust_notes: "Serilog runs in-process and sinks write to files/network endpoints; never log secrets or personal data, and scope sink credentials with least privilege."
lock_in:
  level: "low"
  notes: "Apache-2.0 library; structured-event conventions are portable, while sink ecosystem and configuration shape operational tooling."
evidence:
  - {id: "ev-001", claim: "The serilog/serilog repository publishes Serilog under the Apache License 2.0.", source_url: "https://github.com/serilog/serilog", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Serilog site and repository describe structured logging, enrichment, and sink packages via NuGet.", source_url: "https://serilog.net/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 4.4.2 confirmed via NuGet Serilog package versions: highest stable (non-prerelease) version is 4.4.2; the only later entries are 4.4.3-dev-* prerelease builds (flat-container index). (accessed 2026-12-12).", "source_url": "https://www.nuget.org/packages/Serilog", "source_tier": "tier1_official_primary", "version_scope": "4.4.2", "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:serilog: versions.tracked_majors (source: https://api.nuget.org/v3-flatcontainer/serilog/index.json).'
    source_url: https://api.nuget.org/v3-flatcontainer/serilog/index.json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable Serilog version was not verified in this revision; versions.latest_stable is intentionally null."
  - "Individual sink package maintenance and versions were not verified in this record; vet each sink before production use."
spec:
  package_ecosystem: "NuGet"
  package_name: "Serilog"
  install_command: "dotnet add package Serilog"
  module_formats: ["nuget package"]
  runtime_requirements: ".NET runtime"
  tree_shakeable: null
  typescript_types: null
  zero_dependencies: false
---

# Serilog

## Overview
Serilog is a structured logging library for .NET. Applications emit rich events with named properties, scopes, and enrichment, and output is routed through pluggable sinks (console, file, and remote collectors) instead of free-form text lines.

## When to use
- .NET services needing structured, queryable log events with context enrichment.
- Container/cloud deployments shipping logs to a collector while keeping local console output in development.

## When to avoid
- Throwaway scripts or services satisfied with default framework console logging.

## Installation and setup
```bash
dotnet add package Serilog
dotnet add package Serilog.Sinks.Console
```

## Configuration and usage
Build a logger with enrichment and write structured events:

```csharp
Log.Logger = new LoggerConfiguration()
    .Enrich.FromLogContext()
    .WriteTo.Console()
    .CreateLogger();

Log.Information("Processed order {OrderId} in {ElapsedMs}ms", orderId, elapsedMs);
```

## Limitations and trade-offs
- Sink packages vary in quality and maintenance; each sink added is operational surface.
- Over-logging structured properties can leak sensitive data and inflate volume/cost.

## Security and trust
- Never log secrets, tokens, passwords, or unredacted personal data; log identifiers instead.
- Restrict file-sink directory permissions and remote-sink credentials to least privilege.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin Serilog and each sink from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 license in the official repository | https://github.com/serilog/serilog | 2026-12-11 |
| `ev-002` | Official site describes structured logging and sinks | https://serilog.net/ | 2026-12-11 |

**Unknowns:** Exact latest stable Serilog version was not verified in this revision; versions.latest_stable is intentionally null. Individual sink package maintenance and versions were not verified in this record; vet each sink before production use.
