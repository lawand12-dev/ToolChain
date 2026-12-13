---
schema_version: "2.0.0"
id: "tech:xunit"
record_revision: 1
kind: "library"
name: "xUnit.net"
aliases: ["xunit"]
summary: "xUnit.net is a widely used .NET unit-testing framework with facts, theories, fixtures, and parallel execution for C# and F# test projects."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "testing", "unit-testing", "local-first", "ci-cd"]
maintainer:
  name: "xUnit.net Contributors"
  type: "community"
  url: "https://xunit.net"
external_ids:
  context7_id: "/xunit/xunit"
  github_repo: "xunit/xunit"
links:
  official_site: "https://xunit.net"
  documentation: "https://xunit.net/docs/getting-started/v2/getting-started.html"
  repository: "https://github.com/xunit/xunit"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/xunit/xunit/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source .NET testing framework."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["C#"]
software_status:
  state: "active"
  replaced_by: null
  note: "xUnit v2 packages remain common; v3 uses new package names, so check the major you scaffold."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.9.3"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: null
    - major: '2'
      status: current
      released_at: null
fit:
  use_when:
    - statement: "A .NET codebase wants a mainstream unit-test framework with theories, class fixtures, and parallel test execution."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your project is not .NET-based, or you only need trivial assertions inside an existing runner."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Strong conventions and parallelization speed up large .NET suites, but fixture lifecycle and v2-to-v3 migration need care."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:junit"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare .NET xUnit.net tests with JVM JUnit tests when choosing a stack-wide convention."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "NuGet"
  openssf_scorecard: null
  permissions_required: ["local_test_execution"]
  trust_notes: "Tests run as local .NET code; treat untrusted test projects as untrusted code execution in CI."
evidence:
  - id: "ev-001"
    claim: "xUnit.net is released on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/xunit/xunit"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official xUnit.net documentation describes facts, theories, fixtures, and running tests with dotnet test."
    source_url: "https://xunit.net/docs/getting-started/v2/getting-started.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 2.9.3 confirmed via NuGet xunit (v2) package page: version 2.9.3, 'only updated for security issues. All future feature work has moved onto v3.' See caveats. (accessed 2026-12-12)."
    source_url: https://www.nuget.org/packages/xunit
    source_tier: tier1_official_primary
    version_scope: "2.9.3"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:xunit: versions.tracked_majors (source: https://api.nuget.org/v3-flatcontainer/xunit/index.json).'
    source_url: https://api.nuget.org/v3-flatcontainer/xunit/index.json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable xUnit.net version was not pinned in this entry; check official releases before pinning in CI."
  - "Whether to adopt xUnit v2 packages or the v3 package line needs a per-project migration check."
spec:
  package_ecosystem: "nuget"
  package_name: "xunit"
  install_command: "dotnet add package xunit"
  module_formats: ["nuget"]
---

# xUnit.net

## Overview
xUnit.net is a unit-testing framework for .NET (primarily C#), centred on `[Fact]` tests, data-driven `[Theory]` tests with `[InlineData]`, shared fixtures injected through constructors, and per-test-class instance creation with parallel execution by default.

## When to use
- C#/.NET services and libraries needing facts/theories, collection fixtures, and discoverable tests under `dotnet test`.
- Teams that want traits/categories, test filters, and CI integration through VSTest without a custom harness.

## When to avoid
- Non-.NET stacks, where a language-native runner (Go testing, Vitest, PHPUnit) fits better.
- Browser or mobile end-to-end journeys; xUnit.net is a unit/integration test framework, not a UI driver.

## Installation and setup
Create or extend a test project with the .NET CLI:

```bash
dotnet new xunit -n Calculator.Tests
dotnet add Calculator.Tests package xunit
cd Calculator.Tests && dotnet test
```

## Configuration and usage
Run a fact and a theory from the test project:

```csharp
using Xunit;

public class CalculatorTests
{
    [Fact]
    public void Adds() => Assert.Equal(5, Calculator.Add(2, 3));

    [Theory]
    [InlineData(2, 3, 5)]
    [InlineData(-1, 1, 0)]
    public void Add_cases(int a, int b, int expected) =>
        Assert.Equal(expected, Calculator.Add(a, b));
}
```

Execute the suite with `dotnet test` from the solution or project directory.

## Limitations and trade-offs
- A fresh test-class instance is created per test, which isolates state but changes how shared setup must be expressed (use fixtures).
- The v3 line changes package and runner identifiers; pin the major you tested instead of floating packages.

## Security and trust
- Tests execute compiled project code locally; run untrusted repositories only in isolated CI.
- Keep package versions pinned in project files and review NuGet updates like any dependency change.

## Version notes
- xUnit.net version lines (v2 vs v3) differ in package names and hosting; verify the current line on xunit.net before upgrading.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | xUnit.net is released on GitHub under the Apache-2.0 license. | https://github.com/xunit/xunit | 2026-12-11 |
| `ev-002` | Official xUnit.net documentation describes facts, theories, fixtures, and running tests with dotnet test. | https://xunit.net/docs/getting-started/v2/getting-started.html | 2026-12-11 |

**Unknowns:** Exact latest stable xUnit.net version was not pinned in this entry; check official releases before pinning in CI. Whether to adopt xUnit v2 packages or the v3 package line needs a per-project migration check.
