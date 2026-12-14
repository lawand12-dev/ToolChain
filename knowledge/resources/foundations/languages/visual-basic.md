---
schema_version: "2.0.0"
id: "tech:visual-basic"
record_revision: 1
kind: "language"
name: "Visual Basic"
aliases: ["VB", "VB.NET"]
summary: "Event-driven BASIC dialect from Microsoft for Windows GUI and office automation, now continued as VB.NET on .NET."
primary_category: "foundations"
subcategory: "languages"
tags: [desktop, runtime, cross-platform]
maintainer: {"name": "Microsoft", "type": "company", "url": "https://learn.microsoft.com/en-us/dotnet/visual-basic/"}
links:
  official_site: "https://learn.microsoft.com/en-us/dotnet/visual-basic/"
  documentation: "https://learn.microsoft.com/en-us/dotnet/visual-basic/getting-started/"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": null, "status": "unknown", "evidence_ids": ["ev-001"]}
pricing: {"model":"open_source_free","summary":"Visual Basic via the MIT-licensed .NET/Roslyn compiler with Microsoft's VB documentation and language specification published free online.","status":"unknown","evidence_ids":["ev-001","ev-003"],"tiers":[{"name":"Free","price_usd_month":0,"summary":"MIT-licensed Roslyn compiler in the .NET SDK; VB docs and specification published by Microsoft."}]}
platforms: [windows, linux, macos, cross-platform]
languages: ["Visual Basic", "VB.NET"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "VB.NET is maintained on .NET; classic Visual Basic 6 is legacy and unsupported for new development."
verification: {status: partially_verified, last_verified_at: '2026-12-11', review_interval_days: 180}
versions: {scheme: unversioned, latest_stable: null, lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You maintain VB.NET/.NET Framework line-of-business apps or build Windows GUI and automation tools in the Microsoft stack."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You start new cross-platform or web products; C# and other .NET languages get the investment and hiring."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Productive Windows/.NET GUI development versus a shrinking ecosystem and Microsoft favouring C# for new work."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:dotnet-runtime", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "VB.NET compiles to .NET and runs on the .NET runtime alongside C# and F#.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:fsharp", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "F# is the other Microsoft .NET language, functional-first where VB is imperative and event-driven.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Local tooling runs with user privileges; audit third-party inputs before building or executing them."}
evidence:
  - {"id": "ev-001", "claim": "Microsoft documentation presents Visual Basic as a programming language in the .NET family, while classic Visual Basic 6 was a proprietary product, so licensing varies by generation.", "source_url": "https://learn.microsoft.com/en-us/dotnet/visual-basic/", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Microsoft Visual Basic documentation provides the language reference and getting-started material for building VB.NET applications with the .NET SDK.", "source_url": "https://learn.microsoft.com/en-us/dotnet/visual-basic/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://learn.microsoft.com/en-us/dotnet/visual-basic/). Microsoft's Visual Basic docs offer the .NET SDK download and language specification, and dotnet/rosly…","source_url":"https://learn.microsoft.com/en-us/dotnet/visual-basic/","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
unknowns:
  - "No single SPDX identifier was recorded: classic VB was proprietary; VB.NET rides the open-source .NET platform."
  - "The exact latest VB compiler version bundled with each .NET SDK was not recorded."
spec:
  paradigms: ["imperative", "object-oriented", "event-driven"]
  typing_discipline: "static, strong in VB.NET; Variant typing in classic VB"
  memory_model: "Garbage-collected .NET heap (VB.NET); COM reference counting in classic VB"
  execution_modes: ["jit_dotnet", "ahead_of_time_native"]
  standard_body: "Microsoft (de facto)"
  package_ecosystems: ["NuGet"]
  interop_targets: [".NET libraries", "COM (classic VB)"]
  edition_or_spec: "Visual Basic .NET (current); legacy VB6 dialect"
---

# Visual Basic

## Overview
Visual Basic began as a BASIC dialect tightly bound to Windows GUI building: draw the form, wire events, ship. Classic VB6 is frozen, but the language continued as VB.NET on the common language runtime, sharing NuGet libraries and the Roslyn compiler with C#. Microsoft maintains VB.NET for compatibility while steering new .NET work to C#, so VB today is mostly a legacy-maintenance and line-of-business language.

## When to use
- You maintain VB.NET/.NET Framework line-of-business apps or build Windows GUI and automation tools in the Microsoft stack.
- Maintaining VB.NET and VB6-era line-of-business, office automation, and Windows GUI applications.

## When to avoid
- You start new cross-platform or web products; C# and other .NET languages get the investment and hiring.
- New cross-platform, web, or library work where C# receives Microsoft investment and hiring.

## Installation and setup
Install the .NET SDK, then scaffold a VB console project:
```bash
dotnet new console -n HelloVb -lang "VB"
cd HelloVb
dotnet run
```

## Configuration and usage
A minimal VB.NET program (`Program.vb`):
```vbnet
Module Program
    Sub Main()
        Console.WriteLine("Hello from Visual Basic")
    End Sub
End Module
```

## Limitations and trade-offs
- Classic VB6 code does not upgrade cleanly to VB.NET; COM interop and default properties complicate migrations.
- Library and hiring ecosystems are far smaller than C#, and Microsoft excludes VB from some new features.
- Productive Windows/.NET GUI development versus a shrinking ecosystem and Microsoft favouring C# for new work.

## Security and trust
- VB.NET runs with host process privileges; audit NuGet packages and legacy COM components.
- Pin SDK and package versions so legacy builds stay reproducible.

## Version notes
- VB.NET follows the .NET SDK train; no standalone latest_stable is recorded.
- Check breaking-change notes when upgrading .NET SDKs, especially late binding and Option Strict behaviour.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Microsoft documentation presents Visual Basic as a programming language in the .NET family, while classic Visual Basic 6 was a proprietary product, so licensing varies by generation. | learn.microsoft.com/en-us/dotnet/visual-basic/ | 2026-12-11 |
| `ev-002` | Microsoft Visual Basic documentation provides the language reference and getting-started material for building VB.NET applications with the .NET SDK. | learn.microsoft.com/en-us/dotnet/visual-basic/ | 2026-12-11 |

**Unknowns:** No single SPDX identifier was recorded: classic VB was proprietary; VB.NET rides the open-source .NET platform. The exact latest VB compiler version bundled with each .NET SDK was not recorded.
