---
schema_version: "2.0.0"
id: "tech:fsharp"
record_revision: 2
kind: "language"
name: F#
aliases: []
summary: Functional-first .NET language with ML-derived type inference for domain modelling, data pipelines, and cross-platform .NET services.
primary_category: "foundations"
subcategory: "languages"
tags: [open-source, typed, cross-platform, memory-safe, extensible]
maintainer: {name: F# Software Foundation, type: foundation, url: 'https://fsharp.org'}
external_ids: {github_repo: dotnet/fsharp}
links:
  official_site: https://fsharp.org
  documentation: https://learn.microsoft.com/en-us/dotnet/fsharp/
  repository: https://github.com/dotnet/fsharp
  changelog: https://github.com/dotnet/fsharp/releases
  pricing: null
  security_advisories: null
license: {spdx: MIT, status: verified, evidence_ids: [ev-001]}
pricing: {model: open_source_free, summary: MIT-licensed open-source language and compiler., status: verified, evidence_ids: [ev-001]}
platforms: [linux, macos, windows, cross-platform]
languages: [F#]
software_status:
  state: "active"
  replaced_by: null
  note: Developed openly with the .NET ecosystem; runs cross-platform on .NET.
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"13.9.201","lts":null,"tracked_majors":[{"major":"11","status":"eol","released_at":"2020-04-03"},{"major":"12","status":"unknown","released_at":"2022-05-10"},{"major":"13","status":"current","released_at":"2025-02-11"}]}
fit:
  use_when:
    - statement: You model domains with types and pipelines on .NET and want ML-style inference with full CLR interop.
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: You need a JavaScript/web-first stack or libraries native to another ecosystem; F# rides the .NET platform.
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: Expressive functional code and strong inference versus a smaller ecosystem and hiring pool than C# or TypeScript.
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: 'tech:dotnet-runtime', relation: works_with, source_version_range: null, target_version_range: null, conditions: F# compiles to .NET and runs on the .NET runtime., status: verified, evidence_ids: [ev-002]}
  - {target_id: 'tech:scala', relation: alternative_to, source_version_range: null, target_version_range: null, conditions: 'Both are functional-first statically typed languages, on .NET and the JVM respectively.', status: verified, evidence_ids: [ev-002]}
  - target_id: "tech:vscode"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Microsoft Learn provides an official Get Started with F# in Visual Studio Code guide."
    status: "verified"
    evidence_ids: ["ev-006"]
security: {execution_model: local_code, osv_ecosystem: null, openssf_scorecard: null, permissions_required: [filesystem_read_write, network_outbound], trust_notes: Compiled .NET code runs locally; audit NuGet dependencies as with any .NET build.}
evidence:
  - {id: ev-001, claim: The dotnet/fsharp repository LICENSE.txt states F# is distributed under the MIT License., source_url: 'https://github.com/dotnet/fsharp/blob/main/LICENSE.txt', source_tier: tier1_official_primary, version_scope: all, observed_at: '2026-12-11'}
  - {id: ev-002, claim: Microsoft's F# documentation describes F# as a functional-first language on .NET with type inference and familiar imperative/object-oriented constructs., source_url: 'https://learn.microsoft.com/en-us/dotnet/fsharp/', source_tier: tier1_official_primary, version_scope: current, observed_at: '2026-12-11'}
  - {id: "ev-003", claim: "Official dotnet/fsharp release v13.9.201 confirms version 13.9.201 exists as a published GitHub release.", source_url: "https://github.com/dotnet/fsharp/releases/tag/v13.9.201", source_tier: "tier1_official_primary", version_scope: "13.9.201", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official dotnet/fsharp releases page publishes the 13.x release history used for tracked majors."
    source_url: "https://github.com/dotnet/fsharp/releases"
    source_tier: "tier1_official_primary"
    version_scope: "13.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official dotnet/fsharp releases page lists versioned releases used to classify tracked majors."
    source_url: "https://github.com/dotnet/fsharp/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Microsoft Learn provides a Get Started with F# in Visual Studio Code guide for F# development."
    source_url: "https://learn.microsoft.com/en-us/dotnet/fsharp/get-started/get-started-vscode"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - The exact latest stable F# release bundled with a given .NET SDK was not recorded; check learn.microsoft.com/dotnet/fsharp before pinning.
spec:
  paradigms: [functional, object-oriented, imperative]
  typing_discipline: static, strong, inferred
  memory_model: Garbage-collected CLR heap; immutable data by default
  execution_modes: [ahead_of_time_native, jit_dotnet, interactive_script]
  standard_body: F# Software Foundation
  package_ecosystems: [NuGet]
  interop_targets: [.NET CLR, C# libraries]
  edition_or_spec: F# Language Specification (current)
---

# F#

## Overview
F# is a functional-first language in the ML family targeting .NET, with Hindley-Milner-style type inference, immutable data by default, and full interoperability with C# libraries. It runs cross-platform via .NET and is used for domain modelling, data processing, finance, and scripting. Pipelines, discriminated unions, and pattern matching express business rules directly in types.

## When to use
- You model domains with types and pipelines on .NET and want ML-style inference with full CLR interop.
- Domain-driven .NET services, data pipelines, financial/pricing logic, and F# interactive scripting for data exploration.

## When to avoid
- You need a JavaScript/web-first stack or libraries native to another ecosystem; F# rides the .NET platform.
- Web frontends or ecosystems where mainstream JavaScript/TypeScript tooling is the centre of gravity.

## Installation and setup
Install the .NET SDK, then scaffold an F# console project:
```bash
dotnet new console -n HelloFs -lang "F#"
cd HelloFs
dotnet run
```

## Configuration and usage
A small pipeline example in `Program.fs`:
```fsharp
let numbers = [ 1 .. 5 ] |> List.map (fun x -> x * x)
printfn "%A" numbers
```

## Limitations and trade-offs
- Smaller library ecosystem and hiring pool than C#; some .NET tooling assumes C# idioms.
- Builds pull the .NET SDK; F# interactive and Paket workflows add their own tooling choices.
- Expressive functional code and strong inference versus a smaller ecosystem and hiring pool than C# or TypeScript.

## Security and trust
- Compiled F# runs with the privileges of the host process; review NuGet dependencies before restoring them.
- Pin SDK and package versions (`global.json`, lockfiles) so builds are reproducible across machines.

## Version notes
- F# releases track the .NET SDK train; no standalone latest_stable is recorded (see unknowns).
- Check F# breaking-change notes when upgrading .NET SDKs, especially around computation expressions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The dotnet/fsharp repository LICENSE.txt states F# is distributed under the MIT License. | github.com/dotnet/fsharp/blob/main/LICENSE.txt | 2026-12-11 |
| `ev-002` | Microsoft's F# documentation describes F# as a functional-first language on .NET with type inference and familiar imperative/object-oriented constructs. | learn.microsoft.com/en-us/dotnet/fsharp/ | 2026-12-11 |

**Unknowns:** The exact latest stable F# release bundled with a given .NET SDK was not recorded; check learn.microsoft.com/dotnet/fsharp before pinning.
