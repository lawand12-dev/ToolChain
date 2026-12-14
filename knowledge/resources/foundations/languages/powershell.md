---
schema_version: "2.0.0"
id: "tech:powershell"
record_revision: 1
kind: "language"
name: PowerShell
aliases: []
summary: Cross-platform task-automation shell and scripting language for administering Windows, Linux, macOS, and Microsoft cloud services.
primary_category: "foundations"
subcategory: "languages"
tags: [open-source, cross-platform, terminal, cli-first, typed]
maintainer: {name: Microsoft, type: company, url: 'https://www.microsoft.com'}
external_ids: {github_repo: PowerShell/PowerShell}
links:
  official_site: https://microsoft.com/powershell
  documentation: https://learn.microsoft.com/en-us/powershell/scripting/
  repository: https://github.com/PowerShell/PowerShell
  changelog: https://github.com/PowerShell/PowerShell/releases
  pricing: null
  security_advisories: null
license: {spdx: MIT, status: verified, evidence_ids: [ev-001]}
pricing: {model: open_source_free, summary: MIT-licensed open-source shell and runtime., status: verified, evidence_ids: [ev-001]}
platforms: [linux, macos, windows, cross-platform]
languages: [PowerShell]
software_status:
  state: "active"
  replaced_by: null
  note: PowerShell 7+ is cross-platform on .NET; Windows PowerShell 5.1 is the legacy in-box edition.
verification: {status: partially_verified, last_verified_at: '2026-12-11', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.7.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-02-24"},{"major":"6","status":"eol","released_at":"2018-01-20","eol_at":"2020-09-04","snapshot_path":"knowledge/versions/tech-powershell/6.md","migration_url":"https://endoflife.date/api/v1/products/powershell/releases/6.2"},{"major":"7","status":"current","released_at":"2020-03-04"}]}
fit:
  use_when:
    - statement: You administer Windows, Azure, or Microsoft 365 estates, or automate object pipelines across operating systems.
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: You automate POSIX-only fleets without Microsoft tooling, or need a general-purpose language over Bash/Python.
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: Rich .NET object pipelines versus PowerShell quirks (execution policy, remoting) and a Windows-centric learning curve.
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: 'tech:dotnet-runtime', relation: works_with, source_version_range: null, target_version_range: null, conditions: PowerShell 7 runs on .NET and automates .NET types and assemblies., status: verified, evidence_ids: [ev-002]}
security: {execution_model: local_code, osv_ecosystem: null, openssf_scorecard: null, permissions_required: [filesystem_read_write, network_outbound], trust_notes: Scripts run with the caller's privileges and can remoting-admin hosts; sign scripts and use least-privilege accounts.}
evidence:
  - {id: ev-001, claim: The PowerShell/PowerShell repository LICENSE.txt states PowerShell is distributed under the MIT License., source_url: 'https://github.com/PowerShell/PowerShell/blob/master/LICENSE.txt', source_tier: tier1_official_primary, version_scope: all, observed_at: '2026-12-11'}
  - {id: ev-002, claim: Microsoft's PowerShell scripting documentation describes PowerShell as a cross-platform task-automation framework based on .NET., source_url: 'https://learn.microsoft.com/en-us/powershell/scripting/', source_tier: tier1_official_primary, version_scope: current, observed_at: '2026-12-11'}
  - {"id":"ev-003","claim":"GitHub latest release confirms PowerShell/PowerShell latest stable version 7.7.1 (accessed 2026-12-12).","source_url":"https://github.com/PowerShell/PowerShell/releases/tag/v7.7.1","source_tier":"tier2_registry_advisory","version_scope":"7.7.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:powershell: versions.tracked_majors (source: https://github.com/PowerShell/PowerShell/releases).'
    source_url: https://github.com/PowerShell/PowerShell/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://endoflife.date/api/v1/products/powershell/releases/6.2). endoflife.date product ''powershell'' (https://endoflife.date/api/v1/products/powershell), latest cycle ''7.7''…'
    source_url: https://endoflife.date/api/v1/products/powershell/releases/6.2
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/PowerShell/PowerShell/releases?per_page=100&page=1). github releases PowerShell/PowerShell: major 0 last tag v0.6.0 published 2016-07-09; major…'
    source_url: https://api.github.com/repos/PowerShell/PowerShell/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - The exact latest stable PowerShell 7.x minor was not recorded; check the GitHub releases before pinning.
spec:
  paradigms: [imperative, object-oriented, pipeline-oriented]
  typing_discipline: dynamic, loose (case-insensitive)
  memory_model: Garbage-collected .NET heap; objects flow through pipelines
  execution_modes: [interpreted_script, jit_dotnet]
  standard_body: PowerShell Team (Microsoft)
  package_ecosystems: [PowerShell Gallery]
  interop_targets: [.NET, REST APIs, Windows management APIs]
  edition_or_spec: PowerShell 7.x
---

# PowerShell

## Overview
PowerShell is a cross-platform shell over .NET whose pipelines pass live .NET objects instead of text. Cmdlets administer Windows, Azure, and Microsoft 365, while the full language scripts builds, deployments, and system automation on Linux and macOS too. PowerShell 7 is the actively developed, open-source edition.

## When to use
- You administer Windows, Azure, or Microsoft 365 estates, or automate object pipelines across operating systems.
- Windows/Azure/Microsoft 365 administration, infrastructure automation, and cross-platform DevOps glue using .NET types.

## When to avoid
- You automate POSIX-only fleets without Microsoft tooling, or need a general-purpose language over Bash/Python.
- POSIX-centric pipelines with no Microsoft surface, where Bash/Python are simpler and already installed.

## Installation and setup
Install PowerShell 7 (shown via snap on Ubuntu):
```bash
sudo snap install powershell --classic
pwsh --version
```

## Configuration and usage
An object-pipeline one-liner:
```powershell
Get-ChildItem -Path . -Filter *.log |
  Select-Object Name, Length |
  Sort-Object Length -Descending
```

## Limitations and trade-offs
- Windows PowerShell 5.1 (in-box) differs from PowerShell 7; scripts may need both targets.
- Execution policy, remoting, and module availability complicate locked-down fleets.
- Rich .NET object pipelines versus PowerShell quirks (execution policy, remoting) and a Windows-centric learning curve.

## Security and trust
- Never run unsigned downloaded scripts blindly; prefer script signing and constrained language modes on servers.
- Scope Azure/Microsoft 365 credentials to the minimum management roles the automation needs.

## Version notes
- PowerShell follows semver-style 7.x releases; exact latest minor was not recorded.
- Use `pwsh` for 7.x; reserve `powershell.exe` for legacy 5.1-only modules.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The PowerShell/PowerShell repository LICENSE.txt states PowerShell is distributed under the MIT License. | github.com/PowerShell/PowerShell/blob/master/LICENSE.txt | 2026-12-11 |
| `ev-002` | Microsoft's PowerShell scripting documentation describes PowerShell as a cross-platform task-automation framework based on .NET. | learn.microsoft.com/en-us/powershell/scripting/ | 2026-12-11 |

**Unknowns:** The exact latest stable PowerShell 7.x minor was not recorded; check the GitHub releases before pinning.
