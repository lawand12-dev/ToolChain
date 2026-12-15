---
schema_version: "2.0.0"
id: "tech:catch2"
record_revision: 2
kind: "library"
name: "Catch2"
aliases: ["catch2-cpp"]
summary: "Catch2 is a modern C++ test framework with header/CMake integration, BDD-style sections, matchers, generators, and a CLI test runner producing JUnit/XML and TAP reports."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "testing", "unit-testing", "local-first", "ci-cd", "extensible"]
maintainer:
  name: "Catch2 contributors"
  type: "community"
  url: "https://catch2.net"
external_ids:
  github_repo: "Catch2/Catch2"
links:
  official_site: "https://catch2.net"
  documentation: "https://github.com/catch2/Catch2/blob/devel/docs/tutorial.md"
  repository: "https://github.com/catch2/Catch2"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/catch2/Catch2/security/advisories"
license:
  spdx: "BSL-1.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Boost Software License 1.0 open-source C++ test framework."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Catch2 v3 splits library into a compiled target linked via CMake (Catch2::Catch2WithMain); test registration uses TEST_CASE/SECTION macros."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.16.0"
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "A C++ codebase wants BDD-style TEST_CASE/SECTION tests, generators, and matchers integrated through CMake/CTest."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Google-ecosystem projects standardising on gtest/gmock, or single-header minimalism where doctest fits better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Expressive sections/generators and reporters, balanced against a compiled-library build step versus header-only rivals."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:googletest"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Catch2 sections/matchers with GoogleTest fixtures and gmock expectations."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:doctest"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Catch2's compiled library/reporter set with doctest's single-header approach."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:cmake"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The Catch2 tutorial documents CMake integration for fetching and linking Catch2 in C++ test targets."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["local_test_execution", "workspace_read"]
  trust_notes: "Catch2 test binaries execute project C++ code locally; build and run untrusted repos only in isolated CI."
evidence:
  - id: "ev-001"
    claim: "Catch2 is released on GitHub under the Boost Software License 1.0 (BSL-1.0)."
    source_url: "https://github.com/catch2/Catch2"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Catch2 tutorial documentation describes TEST_CASE, SECTION, matchers, generators, CMake integration, and reporters."
    source_url: "https://github.com/catch2/Catch2/blob/devel/docs/tutorial.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 3.16.0 confirmed via Official Catch2 GitHub releases (catch2/Catch2 redirects to catchorg/Catch2): top release v3.16.0. (accessed 2026-12-12)."
    source_url: https://github.com/catchorg/Catch2/releases
    source_tier: tier1_official_primary
    version_scope: "3.16.0"
    observed_at: '2026-12-12'
unknowns:
  - "Exact latest stable Catch2 version was not pinned in this entry; check GitHub releases before pinning."
  - "v2-to-v3 migration changes (compiled library, renamed macros/reporters) must be verified per pinned major."
spec:
  package_ecosystem: "GitHub"
  package_name: "Catch2"
  install_command: "git submodule add https://github.com/catch2/Catch2 extern/Catch2"
  module_formats: ["cmake"]
---

# Catch2

## Overview
Catch2 is a C++ testing framework where tests are defined with `TEST_CASE` and nested `SECTION`s, assertions use expression-decomposing macros and matchers, and data-driven cases use generators. Suites build into a test executable (usually via CMake/CTest) with built-in command-line filtering and JUnit/XML, TAP, and console reporters.

## When to use
- Modern C++ libraries wanting readable BDD-style sections and rich matchers under CTest.
- Projects needing generators for parameterized cases without external data plumbing.

## When to avoid
- Teams standardised on GoogleTest/gmock mocks and fixtures across a monorepo.
- Embedded/minimal builds where a single-header framework reduces build friction.

## Installation and setup
Vendor Catch2 as a submodule and link it from CMake:

```bash
git submodule add https://github.com/catch2/Catch2 extern/Catch2
cmake -S . -B build -DCMAKE_BUILD_TYPE=Debug
cmake --build build
ctest --test-dir build
```

## Configuration and usage
Write a sectioned test case:

```cpp
#include <catch2/catch_test_macros.hpp>

TEST_CASE("addition", "[math]") {
  REQUIRE(Calculator{}.add(2, 3) == 5);
  SECTION("negatives") {
    REQUIRE(Calculator{}.add(-1, 1) == 0);
  }
}
```

Link `Catch2::Catch2WithMain` (v3) to get `main`, or provide your own with `CATCH_CONFIG_MAIN` on older majors.

## Limitations and trade-offs
- Compiled-library linking and reporter changes across majors require deliberate upgrades.
- Macro-based decomposition can slow compilation in very large test translation units.

## Security and trust
- Test binaries run compiled project code; isolate untrusted repositories in CI.
- Pin the Catch2 version (submodule tag, Conan, or vcpkg baseline) like any dependency.

## Version notes
- Catch2 v3 changed packaging from header-only to a CMake library; test executables and CI recipes must be updated together.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Catch2 is released on GitHub under the Boost Software License 1.0 (BSL-1.0). | https://github.com/catch2/Catch2 | 2026-12-11 |
| `ev-002` | Official Catch2 tutorial documentation describes TEST_CASE, SECTION, matchers, generators, CMake integration, and reporters. | https://github.com/catch2/Catch2/blob/devel/docs/tutorial.md | 2026-12-11 |

**Unknowns:** Exact latest stable Catch2 version was not pinned in this entry; check GitHub releases before pinning. v2-to-v3 migration changes (compiled library, renamed macros/reporters) must be verified per pinned major.
