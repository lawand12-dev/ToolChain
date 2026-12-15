---
schema_version: "2.0.0"
id: "tech:doctest"
record_revision: 2
kind: "library"
name: "doctest"
aliases: ["doctest-cpp"]
summary: "doctest is a lightweight single-header C++ test framework inspired by Catch2, offering TEST_CASE/SUBCASE tests, assertions, and test runners with minimal compile overhead."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "testing", "unit-testing", "local-first", "ci-cd", "embedded"]
maintainer:
  name: "doctest contributors"
  type: "community"
  url: "https://github.com/doctest/doctest"
external_ids:
  context7_id: "/doctest/doctest"
  github_repo: "doctest/doctest"
links:
  official_site: null
  documentation: "https://github.com/doctest/doctest/blob/master/doc/markdown/readme.md"
  repository: "https://github.com/doctest/doctest"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/doctest/doctest/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed single-header open-source C++ test framework."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "One header (doctest.h) with DOCTEST_CONFIG_IMPLEMENT_WITH_MAIN in a single TU; SUBCASE/TEST_CASE macros mirror Catch2 style."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.5.3"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2016-05-22"
    - major: '2'
      status: current
      released_at: "2018-08-23"
fit:
  use_when:
    - statement: "A C++ project wants Catch2-style tests from a single header with fast compile times and no build-system dependency."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Teams needing GoogleMock-style mock expectations or Catch2's full reporter/generator surface."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Minimal integration and compile speed, balanced against a smaller feature surface than Catch2/GoogleTest."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:catch2"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare doctest single-header minimalism with Catch2's broader matcher/reporter set."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:googletest"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare doctest macros with GoogleTest fixtures and gmock for C++ suites."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:cmake"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "doctest integrates with CMake via find_package(doctest) and CTest test discovery."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["local_test_execution", "workspace_read"]
  trust_notes: "doctest test binaries execute project C++ code locally; build and run untrusted repos only in isolated CI."
evidence:
  - id: "ev-001"
    claim: "doctest is released on GitHub under the MIT license."
    source_url: "https://github.com/doctest/doctest"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official doctest documentation describes the single-header framework, TEST_CASE/SUBCASE macros, assertions, and configuration."
    source_url: "https://github.com/doctest/doctest/blob/master/doc/markdown/readme.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official doctest/doctest release v2.5.3 confirms latest stable version 2.5.3."
    source_url: "https://github.com/doctest/doctest/releases/tag/v2.5.3"
    source_tier: "tier1_official_primary"
    version_scope: "2.5.3"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official doctest/doctest releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/doctest/doctest/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official doctest build-systems documentation describes CMake integration including find_package(doctest) and doctest_discover_tests for CTest."
    source_url: "https://github.com/doctest/doctest/blob/master/doc/markdown/build-systems.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable doctest release was not pinned in this entry; check GitHub releases before pinning."
  - "Feature gaps versus Catch2 (generators, some reporters) vary by release; verify against the pinned header."
spec:
  package_ecosystem: "GitHub"
  package_name: "doctest"
  install_command: "git submodule add https://github.com/doctest/doctest extern/doctest"
  module_formats: ["header_only"]
---

# doctest

## Overview
doctest is a single-header C++ test framework modelled on Catch2's syntax. Test cases use `TEST_CASE` with nested `SUBCASE`s, assertions decompose expressions, and one translation unit defines `DOCTEST_CONFIG_IMPLEMENT_WITH_MAIN` to produce the runner, keeping integration to copying one header into the tree.

## When to use
- Small/medium C++ projects and embedded-adjacent builds wanting fast-compiling tests with no library build step.
- Header/library projects shipping tests alongside a single public header.

## When to avoid
- Suites needing mock expectations (gmock) or Catch2's generators/reporters.
- Large monorepos standardised on GoogleTest fixtures and Bazel rules.

## Installation and setup
Vendor the single header and include it:

```bash
git submodule add https://github.com/doctest/doctest extern/doctest
cmake -S . -B build -DCMAKE_BUILD_TYPE=Debug
cmake --build build && ./build/tests
```

## Configuration and usage
Write a test translation unit:

```cpp
#define DOCTEST_CONFIG_IMPLEMENT_WITH_MAIN
#include "doctest/doctest.h"

TEST_CASE("addition") {
  SUBCASE("positive") {
    CHECK(Calculator{}.add(2, 3) == 5);
  }
  SUBCASE("negative") {
    CHECK(Calculator{}.add(-1, 1) == 0);
  }
}
```

Other test files include the header without the implementation macro; run the binary with doctest CLI filters/reporters.

## Limitations and trade-offs
- Deliberately smaller surface than Catch2/GoogleTest: fewer matchers, no mock framework, limited generators.
- Single-header convenience means vendoring discipline (pin the exact header) replaces package management.

## Security and trust
- Test binaries execute compiled project code; isolate untrusted repositories in CI.
- Pin the vendored header/submodule tag; review updates like any dependency change.

## Version notes
- doctest releases are infrequent and stable-syntax focused; check the changelog before assuming Catch2 parity features.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | doctest is released on GitHub under the MIT license. | https://github.com/doctest/doctest | 2026-12-11 |
| `ev-002` | Official doctest documentation describes the single-header framework, TEST_CASE/SUBCASE macros, assertions, and configuration. | https://github.com/doctest/doctest/blob/master/doc/markdown/readme.md | 2026-12-11 |

**Unknowns:** Exact latest stable doctest release was not pinned in this entry; check GitHub releases before pinning. Feature gaps versus Catch2 (generators, some reporters) vary by release; verify against the pinned header.
