---
schema_version: "2.0.0"
id: "tech:visual-studio"
record_revision: 2
kind: "developer_tool"
name: "Visual Studio"
aliases: ["Microsoft Visual Studio"]
summary: "Microsoft integrated development environment for Windows with code editing, debugging, profiling, testing, and Azure tooling for .NET and C++ development."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["editor", "desktop", "debugging", "extensible", "ci-cd"]
maintainer:
  name: "Microsoft"
  type: "company"
  url: "https://visualstudio.microsoft.com/"
external_ids: {}
links:
  official_site: "https://visualstudio.microsoft.com/"
  documentation: "https://learn.microsoft.com/en-us/visualstudio/ide/"
  repository: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free Community edition with paid Professional and Enterprise editions; terms vary by edition."
  status: "unknown"
  tiers:
    - name: Enterprise standard
      price_usd_month: 499.92
      summary: Per user/month, paid annually; renewal rate $214.09 per user/month after the first year. Includes Visual Studio Enterprise, Azure DevOps Basic + Test Plans, $150 monthly Azure credit, premium dev/test software, and Power BI Pro.
    - name: Professional standard
      price_usd_month: 99.99
      summary: Per user/month, paid annually; renewal rate $66.59 per user/month after the first year. Includes Visual Studio Professional, Azure DevOps Basic, and $50 monthly Azure credit.
    - name: Enterprise monthly
      price_usd_month: 250
      summary: Per user/month, billed month-to-month. Includes Visual Studio Enterprise and Azure DevOps Basic + Test Plans.
    - name: Professional monthly
      price_usd_month: 45
      summary: Per user/month, billed month-to-month. Includes Visual Studio Professional and Azure DevOps Basic.
    - name: IDE standalone
      price_usd_month: null
      summary: One-time purchase for $499; includes perpetual licensing without the other subscription benefits.
platforms: ["windows"]
languages: ["C#", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Visual Studio for Mac has been retired; Visual Studio on Windows is the current flagship IDE for .NET and native development."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "18.13.0"
  tracked_majors: [{"major": "18", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You develop .NET or native C++ on Windows and want integrated editing, debugging, profiling, and testing in one IDE.", evidence_ids: ["ev-002"]}
    - {statement: "You need deep Windows, Azure, and Microsoft platform integration with a large extension ecosystem.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You mainly edit code on macOS or Linux; Visual Studio is Windows-focused now that Visual Studio for Mac is retired.", evidence_ids: ["ev-002"]}
    - {statement: "You want a lightweight, cross-platform editor; use VS Code instead of the full Visual Studio IDE.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Complete Microsoft-platform IDE with debugging and tooling depth, traded against Windows focus, weight, and edition-based licensing.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:vscode", relation: "alternative_to", conditions: "Both are Microsoft editors; Visual Studio is the full Windows IDE for .NET and C++, VS Code is the lightweight cross-platform editor.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:xcode", relation: "alternative_to", conditions: "Both are platform-vendor IDEs with integrated debugging; Visual Studio targets Windows/.NET/C++, Xcode targets Apple platforms.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:neovim"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Neovim is a terminal editor while Visual Studio is a full graphical IDE for Windows and .NET development."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process", "outbound_network"]
  trust_notes: "Visual Studio extensions run with full user privileges and solutions can specify build steps; install only trusted extensions and review untrusted solutions before building."
evidence:
  - {id: "ev-001", claim: "The official Visual Studio site describes Microsoft's IDE for Windows covering code editing, debugging, and development across .NET and other workloads.", source_url: "https://visualstudio.microsoft.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Microsoft Learn Visual Studio documentation covers the IDE, editors, debuggers, and workload tooling for Windows development.", source_url: "https://learn.microsoft.com/en-us/visualstudio/ide/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 18.13.0 confirmed via Official Visual Studio 2026 release notes (Microsoft Learn): 'the availability of the Visual Studio 2026 December update' — '18.13.0 Released on December 8, 2026', the newest entry on the page. (accessed 2026-12-12).", "source_url": "https://learn.microsoft.com/en-us/visualstudio/releases/2026/release-notes", "source_tier": "tier1_official_primary", "version_scope": "18.13.0", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official Visual Studio site describes Microsoft's IDE for Windows covering editing, debugging, and .NET development."
    source_url: "https://visualstudio.microsoft.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:visual-studio: pricing.tiers (source: https://visualstudio.microsoft.com/vs/pricing/?tab=paid-subscriptions).'
    source_url: https://visualstudio.microsoft.com/vs/pricing/?tab=paid-subscriptions
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one."
  - "No single SPDX identifier applies to proprietary Visual Studio editions; check current Community, Professional, and Enterprise terms before redistributing or standardising."
spec:
  interface: "gui"
  install_methods: ["installer"]
  primary_workflows: ["integrated_development", "code_editing", "debugging_and_profiling", "testing_and_build"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# Visual Studio

## Overview
Visual Studio is Microsoft's flagship integrated development environment for Windows, combining a code editor with integrated debugging, profiling, testing, source control, and Azure tooling. It is strongest for .NET and native C++ development, with workload-based installation and a large extension ecosystem. Visual Studio for Mac has been retired, so the Windows IDE is the current product, distinct from the lightweight cross-platform VS Code editor.

## When to use
- You develop .NET or native C++ on Windows and want integrated editing, debugging, profiling, and testing in one IDE.
- You need deep Windows, Azure, and Microsoft platform integration with a large extension ecosystem.

## When to avoid
- You mainly edit code on macOS or Linux; Visual Studio is Windows-focused now that Visual Studio for Mac is retired.
- You want a lightweight, cross-platform editor; use VS Code instead of the full Visual Studio IDE.

## Installation and setup
Install Visual Studio from visualstudio.microsoft.com, selecting only the workloads you need:
```bash
# Windows: run the Visual Studio Installer from visualstudio.microsoft.com, then:
devenv /? | head -5
```

## Configuration and usage
Workloads, extensions, and per-user settings are managed by the installer and IDE; confirm your workload set before team rollout:
```bash
# In Visual Studio: Extensions > Manage Extensions; workloads via Visual Studio Installer
```

## Limitations and trade-offs
- Windows-only current product; macOS developers lost Visual Studio for Mac and must use VS Code or Xcode.
- Heavyweight compared with VS Code; workload selection strongly affects disk footprint and update time.
- Edition licensing (Community vs Professional/Enterprise) restricts some organisations and features.

## Security and trust
- Extensions execute with full user privileges; restrict extension installs on managed machines to vetted publishers.
- Solutions and projects can contain build customisations; review untrusted solutions before building or debugging them.

## Version notes
- Exact latest stable release was not pinned for this record; check the official site or repository releases.
- No SPDX identifier is recorded for this proprietary IDE; check visualstudio.microsoft.com for current editions. No public source repository is linked here to avoid implying the proprietary IDE is open source.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The official Visual Studio site describes Microsoft's IDE for Windows covering code editin | visualstudio.microsoft.com | 2026-12-11 |
| `ev-002` | Official Microsoft Learn Visual Studio documentation covers the IDE, editors, debuggers, a | learn.microsoft.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one. No single SPDX identifier applies to proprietary Visual Studio editions; check current Community, Professional, and Enterprise terms before redistributing or standardising.
