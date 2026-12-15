---
schema_version: "2.0.0"
id: "tech:googletest"
record_revision: 2
kind: "library"
name: "GoogleTest"
aliases: ["gtest", "googletest-cpp"]
summary: "GoogleTest (gtest/gmock) is Google's C++ testing framework with fixture classes, death/typed tests, a rich assertion/matcher library, and mock-object expectations."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "testing", "unit-testing", "local-first", "ci-cd", "extensible"]
maintainer:
  name: "Google"
  type: "company"
  url: "https://google.github.io/googletest/"
external_ids:
  context7_id: "/google/googletest"
  github_repo: "google/googletest"
links:
  official_site: "https://google.github.io/googletest/"
  documentation: "https://google.github.io/googletest/primer.html"
  repository: "https://github.com/google/googletest"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/google/googletest/security/advisories"
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source C++ testing framework (GoogleTest plus GoogleMock)."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Tests are TEST/TEST_F cases run by a gtest-linked executable; gmock matchers/expectations ship in the same repository."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.18.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2023-01-17"
fit:
  use_when:
    - statement: "A C++ project wants fixture-based tests, typed/death tests, parametrised cases, and gmock expectations under CMake/CTest or Bazel."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Teams preferring Catch2's SECTION/BDD style over fixture classes, or header-only minimal builds."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Battle-tested fixtures/mocks and ecosystem adoption, balanced against more boilerplate ceremony than SECTION-style frameworks."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:catch2"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare GoogleTest fixtures/gmock with Catch2 sections/generators for C++ suites."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:doctest"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare GoogleTest's library/mocking depth with doctest's single-header minimalism."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:cpp"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "GoogleTest 1.18.x requires at least C++17."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["local_test_execution", "workspace_read"]
  trust_notes: "GoogleTest binaries execute project C++ code locally; build and run untrusted repos only in isolated CI."
evidence:
  - id: "ev-001"
    claim: "GoogleTest is released on GitHub under the BSD-3-Clause license."
    source_url: "https://github.com/google/googletest"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official GoogleTest primer documentation describes TEST/TEST_F fixtures, assertions, parametrised tests, and running test executables."
    source_url: "https://google.github.io/googletest/primer.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official google/googletest release v1.18.0 publishes version 1.18.0."
    source_url: "https://github.com/google/googletest/releases/tag/v1.18.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.18.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official google/googletest releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/google/googletest/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official GoogleTest README describes GoogleTest as Google's C++ test framework and notes the 1.18.x branch requires at least C++17."
    source_url: "https://github.com/google/googletest/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "1.18.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable GoogleTest release was not pinned in this entry; check GitHub releases before pinning."
  - "CMake/Bazel integration details and C++ standard floors vary by release; verify the pinned release."
spec:
  package_ecosystem: "GitHub"
  package_name: "googletest"
  install_command: "git submodule add https://github.com/google/googletest extern/googletest"
  module_formats: ["cmake"]
---

# GoogleTest

## Overview
GoogleTest is Google's C++ test framework: test cases are functions or fixture-class methods (`TEST_F`), assertions come from a large matcher/expectation library, and GoogleMock adds mock objects with `EXPECT_CALL` verification. Suites compile into executables run directly or under CTest/Bazel, with filters, shuffling, and XML output.

## When to use
- Large C++ codebases needing fixtures, typed/death tests, parametrised suites, and mock expectations.
- Monorepos already on CMake or Bazel with gtest targets.

## When to avoid
- Small projects wanting SECTION-style flow or a single-header drop-in (Catch2/doctest).
- Non-C++ stacks, which need their language-native runners.

## Installation and setup
Vendor GoogleTest and link it from CMake:

```bash
git submodule add https://github.com/google/googletest extern/googletest
cmake -S . -B build -DCMAKE_BUILD_TYPE=Debug
cmake --build build
ctest --test-dir build
```

## Configuration and usage
Write a fixture test with a mock expectation:

```cpp
#include <gtest/gtest.h>

class CalcTest : public ::testing::Test {
 protected:
  Calculator calc;
};

TEST_F(CalcTest, Adds) {
  EXPECT_EQ(calc.add(2, 3), 5);
}
```

Link `GTest::gtest_main` (and `GTest::gmock` for mocks) from your pinned GoogleTest release.

## Limitations and trade-offs
- Fixture ceremony and matcher verbosity are heavier than SECTION-style frameworks for simple cases.
- Release cadence and C++ standard floors move; pin and re-test on upgrade.

## Security and trust
- Test executables run compiled project code; isolate untrusted repositories in CI.
- Pin the GoogleTest release (submodule tag or package baseline) like any dependency.

## Version notes
- GoogleTest releases track CMake/Bazel and C++ standard support; read release notes before bumping enforced standards.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GoogleTest is released on GitHub under the BSD-3-Clause license. | https://github.com/google/googletest | 2026-12-11 |
| `ev-002` | Official GoogleTest primer documentation describes TEST/TEST_F fixtures, assertions, parametrised tests, and running test executables. | https://google.github.io/googletest/primer.html | 2026-12-11 |

**Unknowns:** Exact latest stable GoogleTest release was not pinned in this entry; check GitHub releases before pinning. CMake/Bazel integration details and C++ standard floors vary by release; verify the pinned release.
