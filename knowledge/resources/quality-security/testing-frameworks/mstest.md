---
schema_version: "2.0.0"
id: "tech:mstest"
record_revision: 2
kind: "library"
name: "MSTest"
aliases: ["mstest-framework", "Microsoft.Testing.Platform"]
summary: "MSTest is Microsoft's .NET unit-testing framework supporting TestMethod/TestClass attributes, data-driven tests, and dotnet test or Microsoft.Testing.Platform runs."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "testing", "unit-testing", "local-first", "ci-cd"]
maintainer:
  name: "Microsoft"
  type: "company"
  url: "https://github.com/microsoft/testfx"
external_ids:
  github_repo: "microsoft/testfx"
links:
  official_site: null
  documentation: "https://learn.microsoft.com/en-us/visualstudio/test/mstest-run-tests"
  repository: "https://github.com/microsoft/testfx"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/microsoft/testfx/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Microsoft testing framework."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["C#"]
software_status:
  state: "active"
  replaced_by: null
  note: "MSTest v3+ and Microsoft.Testing.Platform change runners/packages; check which line a template scaffolds."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.5.3"
  lts: null
  tracked_majors:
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
    - statement: "A .NET codebase inside the Microsoft/Visual Studio ecosystem wants built-in TestClass/TestMethod tests with dotnet test integration."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Teams preferring xUnit/NUnit conventions, or non-.NET stacks where a language-native runner fits better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "First-party Visual Studio and dotnet test integration, balanced against historically different conventions versus xUnit/NUnit."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:xunit"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare MSTest attribute and lifecycle model with xUnit.net."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:nunit"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare MSTest with NUnit when choosing a .NET test framework."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:visual-studio"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Run and debug MSTest tests in Visual Studio Test Explorer."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "NuGet"
  openssf_scorecard: null
  permissions_required: ["local_test_execution"]
  trust_notes: "Tests run as local .NET code; treat untrusted test projects as untrusted code execution in CI."
evidence:
  - id: "ev-001"
    claim: "MSTest/testfx source is released on GitHub under the MIT license."
    source_url: "https://github.com/microsoft/testfx"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Microsoft documentation describes running MSTest tests with [TestClass]/[TestMethod] via dotnet test and Microsoft.Testing.Platform."
    source_url: "https://learn.microsoft.com/en-us/visualstudio/test/mstest-run-tests"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official microsoft/testfx release v4.5.3 confirms latest stable version 4.5.3."
    source_url: "https://github.com/microsoft/testfx/releases/tag/v4.5.3"
    source_tier: "tier1_official_primary"
    version_scope: "4.5.3"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official microsoft/testfx releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/microsoft/testfx/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Microsoft Learn documentation states Visual Studio includes the Microsoft unit test frameworks, Test Explorer can run frameworks with a Test Explorer adapter, and documents MSTest playlist support."
    source_url: "https://learn.microsoft.com/en-us/visualstudio/test/run-unit-tests-with-test-explorer"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable MSTest version was not pinned in this entry; check NuGet/GitHub releases before pinning."
  - "Whether a project uses VSTest packages or Microsoft.Testing.Platform needs a per-project check."
spec:
  package_ecosystem: "nuget"
  package_name: "MSTest.TestAdapter"
  install_command: "dotnet add package MSTest.TestAdapter"
  module_formats: ["nuget"]
---

# MSTest

## Overview
MSTest is Microsoft's unit-testing framework for .NET. Tests use classes and methods marked `[TestClass]`/`[TestMethod]`, with lifecycle attributes such as `[TestInitialize]`, data-driven `[DataRow]` cases, and execution through `dotnet test` (VSTest) or the newer Microsoft.Testing.Platform.

## When to use
- .NET solutions already standardised on Visual Studio / Microsoft tooling and `dotnet test`.
- Teams wanting data-driven rows, deployment items, and first-party support.

## When to avoid
- Codebases standardised on xUnit.net or NUnit conventions, where migration cost outweighs benefits.
- Non-.NET stacks or UI-driven end-to-end coverage.

## Installation and setup
Create a test project with the MSTest template or add packages:

```bash
dotnet new mstest -n Calculator.Tests
cd Calculator.Tests && dotnet test
```

## Configuration and usage
Write a data-driven test class:

```
[TestClass]
public class CalculatorTests
{
    [DataTestMethod]
    [DataRow(2, 3, 5)]
    [DataRow(-1, 1, 0)]
    public void Adds(int a, int b, int expected) => Assert.AreEqual(expected, Calculator.Add(a,b));
}
```

Run with `dotnet test`; newer templates may produce a Microsoft.Testing.Platform executable instead.

## Limitations and trade-offs
- The VSTest-package line and Microsoft.Testing.Platform line differ in project shape; pin one deliberately.
- Some advanced scenarios (deployment items, private objects) are MSTest-specific legacy features.

## Security and trust
- Tests execute compiled project code locally; run untrusted repositories only in isolated CI.
- Pin test-platform packages and review upgrades as dependency changes.

## Version notes
- Testfx/MSTest packaging changed across majors (adapter packages vs Microsoft.Testing.Platform); verify the runner for your pinned version.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MSTest/testfx source is released on GitHub under the MIT license. | https://github.com/microsoft/testfx | 2026-12-11 |
| `ev-002` | Microsoft documentation describes running MSTest tests with [TestClass]/[TestMethod] via dotnet test and Microsoft.Testing.Platform. | https://learn.microsoft.com/en-us/visualstudio/test/mstest-run-tests | 2026-12-11 |

**Unknowns:** Exact latest stable MSTest version was not pinned in this entry; check NuGet/GitHub releases before pinning. Whether a project uses VSTest packages or Microsoft.Testing.Platform needs a per-project check.
