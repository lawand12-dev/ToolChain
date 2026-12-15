---
schema_version: "2.0.0"
id: "tech:nunit"
record_revision: 2
kind: "library"
name: "NUnit"
aliases: ["nunit-framework"]
summary: "NUnit is a .NET unit-testing framework for C# and other .NET languages supporting attributes, parameterized tests, fixtures, and dotnet test integration."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "testing", "unit-testing", "local-first", "ci-cd", "extensible"]
maintainer:
  name: "NUnit Project"
  type: "community"
  url: "https://nunit.org"
external_ids:
  github_repo: "nunit/nunit"
links:
  official_site: "https://nunit.org"
  documentation: "https://docs.nunit.org/articles/nunit/getting-started/getting-started.html"
  repository: "https://github.com/nunit/nunit"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/nunit/nunit/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source .NET testing framework."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["C#"]
software_status:
  state: "active"
  replaced_by: null
  note: "Attribute-based tests ([Test], [TestCase]) with fixtures, categories, and parallel execution via dotnet test/VSTest."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.0.0"
  lts: null
  tracked_majors:
    - major: '2'
      status: unknown
      released_at: null
    - major: '3'
      status: unknown
      released_at: null
    - major: '4'
      status: unknown
      released_at: null
    - major: '5'
      status: current
      released_at: null
fit:
  use_when:
    - statement: "A .NET codebase wants a mainstream unit-test framework with parameterized cases, fixtures, and extensible assertions."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Non-.NET codebases, or browser/mobile UI journeys that need a UI driver rather than a unit-test runner."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Rich fixture and parameterization model with large-suite parallelism, balanced against learning fixture lifecycle details."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:xunit"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare NUnit with xUnit.net when choosing a .NET unit-test convention."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:junit"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare NUnit .NET tests with JUnit JVM tests for a stack-wide convention."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:visual-studio"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Create NUnit test projects in Visual Studio using the NUnit Test Project template and Test Explorer adapter."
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
    claim: "NUnit is released on GitHub under the MIT license."
    source_url: "https://github.com/nunit/nunit"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official NUnit documentation describes creating tests with attributes and running them with the NUnit adapter/dotnet test."
    source_url: "https://docs.nunit.org/articles/nunit/getting-started/getting-started.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official nunit/nunit release v5.0.0 confirms latest stable version 5.0.0."
    source_url: "https://github.com/nunit/nunit/releases/tag/v5.0.0"
    source_tier: "tier1_official_primary"
    version_scope: "5.0.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official nunit/nunit releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/nunit/nunit/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official NUnit installation documentation describes using Visual Studio as the development tool, with the NUnit Test Project template adding NUnit, NUnit3TestAdapter, analyzer, Microsoft Test SDK and coverlet references."
    source_url: "https://raw.githubusercontent.com/nunit/docs/master/docs/articles/nunit/getting-started/installation.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable NUnit version was not pinned in this entry; check NuGet/official releases before pinning."
  - "Exact adapter/package names vary by NUnit major; verify the pinned major's packages."
spec:
  package_ecosystem: "nuget"
  package_name: "NUnit"
  install_command: "dotnet add package NUnit"
  module_formats: ["nuget"]
---

# NUnit

## Overview
NUnit is a unit-testing framework for .NET languages. Tests are marked with attributes such as `[Test]` and `[TestCase]`, share setup through fixtures, and run under `dotnet test` through the VSTest adapter, with support for categories, parameterization, and parallel execution.

## When to use
- C#/.NET libraries and services needing parameterized unit and integration tests under `dotnet test`.
- Teams wanting categories, fixtures, and custom extensions without a convention-heavy framework.

## When to avoid
- Non-.NET stacks, where a language-native runner fits better.
- End-to-end browser or mobile journeys; NUnit tests code in-process, it does not drive UIs.

## Installation and setup
Add NUnit and its test adapter to a .NET test project:

```bash
dotnet new nunit -n Calculator.Tests
dotnet add Calculator.Tests package NUnit
dotnet add Calculator.Tests package NUnit3TestAdapter
dotnet add Calculator.Tests package Microsoft.NET.Test.Sdk
cd Calculator.Tests && dotnet test
```

## Configuration and usage
Write a test with parameterized cases:

```
[TestCase(2, 3, 5)]
[TestCase(-1, 1, 0)]
public void Adds(int a, int b, int expected) => Assert.That(Calculator.Add(a,b), Is.EqualTo(expected));
```

Run the suite with `dotnet test` from the solution or project directory.

## Limitations and trade-offs
- Fixture lifecycle and parallelization settings need care in large suites to avoid shared-state flakes.
- Adapter and SDK package versions must match the NUnit major you pin.

## Security and trust
- Tests execute compiled project code locally; run untrusted repositories only in isolated CI.
- Keep package versions pinned and review NuGet updates like any dependency change.

## Version notes
- NUnit majors change adapter packaging; verify the current package set on nunit.org before upgrading.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | NUnit is released on GitHub under the MIT license. | https://github.com/nunit/nunit | 2026-12-11 |
| `ev-002` | Official NUnit documentation describes creating tests with attributes and running them with the NUnit adapter/dotnet test. | https://docs.nunit.org/articles/nunit/getting-started/getting-started.html | 2026-12-11 |

**Unknowns:** Exact latest stable NUnit version was not pinned in this entry; check NuGet/official releases before pinning. Exact adapter/package names vary by NUnit major; verify the pinned major's packages.
