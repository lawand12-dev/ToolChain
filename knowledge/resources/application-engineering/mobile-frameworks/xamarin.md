---
schema_version: "2.0.0"
id: "tech:xamarin"
record_revision: 2
kind: "framework"
name: "Xamarin"
aliases: ["Xamarin.Forms"]
summary: "Archived Microsoft mobile platform that built native iOS and Android apps from C# and XAML, now discontinued and replaced by .NET MAUI for new development."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["mobile", "cross-platform", "desktop", "open-source"]
maintainer: {name: "Microsoft", type: "company", url: "https://dotnet.microsoft.com"}
external_ids: {github_repo: "xamarin/Xamarin.Forms"}
links: {official_site: null, documentation: "https://learn.microsoft.com/dotnet/maui/", repository: "https://github.com/xamarin/Xamarin.Forms", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Xamarin was a commercial Microsoft platform; current licensing and support terms were not verified in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["ios", "android", "macos", "windows"]
languages: ["C#", "XAML"]
software_status:
  state: "archived"
  replaced_by: "tech:dotnet-maui"
  note: "Xamarin support has ended; Microsoft directs migration to .NET MAUI. Do not start new Xamarin apps."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.0.0-sr17"
  lts: null
  tracked_majors:
    - major: "5"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You must maintain a legacy Xamarin.iOS, Xamarin.Android, or Xamarin.Forms application during a planned migration.", evidence_ids: ["ev-002"]}
    - {statement: "You need to understand an existing Xamarin codebase's XAML pages and native bindings while porting it.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a mobile application; use .NET MAUI instead of the discontinued Xamarin platform.", evidence_ids: ["ev-002"]}
    - {statement: "Your build pipeline needs current platform SDKs and Microsoft support for new OS releases.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Xamarin reused C# across iOS and Android historically, traded against discontinued support and a forced migration path.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:dotnet-maui", relation: "alternative_to", status: "verified", conditions: ".NET MAUI is Microsoft's supported successor to Xamarin.Forms for C# and XAML cross-platform applications.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:dotnet-runtime", relation: "requires", status: "conditional", conditions: "Historical Xamarin workloads built on .NET and Mono runtimes inside Visual Studio and MSBuild toolchains.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:flutter", relation: "alternative_to", conditions: "Both build cross-platform mobile apps; Xamarin.Forms used C# and XAML while Flutter uses Dart and its own rendering engine.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["device_capabilities_via_platform_apis"]
  trust_notes: "Xamarin apps are native binaries from an unmaintained platform: keep signing keys out of source control, minimise device permissions, and prioritise migration over patching."
evidence:
  - {id: "ev-001", claim: "Xamarin.Forms source remains visible in the archived xamarin/Xamarin.Forms repository; no SPDX licence is claimed for the Xamarin platform in this record.", source_url: "https://github.com/xamarin/Xamarin.Forms", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Microsoft .NET MAUI documentation presents .NET MAUI as the successor path for Xamarin.Forms applications, including migration guidance.", source_url: "https://learn.microsoft.com/dotnet/maui/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official LICENSE file in xamarin/Xamarin.Forms states the MIT License terms.", "source_url": "https://raw.githubusercontent.com/xamarin/Xamarin.Forms/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - {"id": "ev-004", "claim": "Latest stable version 5.0.0-sr17 confirmed via Official GitHub xamarin/Xamarin.Forms latest release release-5.0.0-sr17, first on the releases page (final Xamarin.Forms service release; product superseded by .NET MAUI). (accessed 2026-12-12).", "source_url": "https://github.com/xamarin/Xamarin.Forms/releases/tag/release-5.0.0-sr17", "source_tier": "tier1_official_primary", "version_scope": "5.0.0-sr17", "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Official pricing page states: Repo LICENSE is The MIT License (copyright .NET Foundation Contributors), per official repo LICENSE file. (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/xamarin/Xamarin.Forms/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "Exact final Xamarin release versions per platform were not verified in this record."
  - "Historical Xamarin commercial licence terms were not verified in this record."
spec:
  domain: "mobile_framework"
  primary_languages: ["C#", "XAML"]
  rendering_or_execution_model: "C# and XAML compiled to native iOS and Android applications via Xamarin.iOS, Xamarin.Android, and Xamarin.Forms"
  install_command: "Install the Xamarin workloads in Visual Studio (historical; unsupported for new apps)"
  routing_model: "xaml_navigation_and_native_projects"
  deployment_targets: ["ios", "android", "macos", "windows"]
  built_in_capabilities: ["xaml_ui", "native_bindings", "cross_platform_apps"]
---

# Xamarin

## Overview
Xamarin was Microsoft's platform for building native iOS and Android applications with C#. Xamarin.iOS and Xamarin.Android targeted each platform directly, while Xamarin.Forms shared a XAML user interface across platforms.

Microsoft discontinued Xamarin in favour of .NET MAUI. Existing Xamarin applications should be migrated rather than extended, because platform SDKs and support lifecycles have ended.

## When to use
- You must maintain a legacy Xamarin.iOS, Xamarin.Android, or Xamarin.Forms application during a planned migration.
- You need to understand an existing Xamarin codebase's XAML pages and native bindings while porting it.

## When to avoid
- You are starting a mobile application; use .NET MAUI instead of the discontinued Xamarin platform.
- Your build pipeline needs current platform SDKs and Microsoft support for new OS releases.

## Installation and setup
```bash
Install the Xamarin workloads in Visual Studio (historical; unsupported for new apps)
```

## Configuration and usage
A historical Xamarin.Forms page; new pages should be authored in .NET MAUI XAML:

```xml
<ContentPage xmlns="http://xamarin.com/schemas/2014/forms"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             x:Class="HelloApp.MainPage">
  <Label Text="Hello Xamarin" HorizontalOptions="Center" />
</ContentPage>
```

## Limitations and trade-offs
- Discontinued platform: no new OS SDK support, security fixes, or Microsoft servicing.
- Migration to .NET MAUI touches project files, handlers, bindings, and deprecated APIs.
- Legacy bindings and NuGet packages may not restore or build on current toolchains.

## Security and trust
- Xamarin apps are native binaries from an unmaintained platform: keep signing keys out of source control, minimise device permissions, and prioritise migration over patching.
- Do not ship new builds from unpatched Xamarin toolchains; expedite .NET MAUI migration for store releases.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Xamarin is archived and unsupported; versions.latest_stable is intentionally null in this record.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Xamarin.Forms source remains visible in the archived xamarin/Xamarin.Forms repository; no SPDX licence is claimed for the Xamarin platform in this record. | https://github.com/xamarin/Xamarin.Forms | 2026-12-11 |
| `ev-002` | Microsoft .NET MAUI documentation presents .NET MAUI as the successor path for Xamarin.Forms applications, including migration guidance. | https://learn.microsoft.com/dotnet/maui/ | 2026-12-11 |

**Unknowns:** Exact final Xamarin release versions per platform were not verified in this record. Historical Xamarin commercial licence terms were not verified in this record.
