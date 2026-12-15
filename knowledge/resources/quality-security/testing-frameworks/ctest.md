---
schema_version: "2.0.0"
id: "tech:ctest"
record_revision: 2
kind: "developer_tool"
name: "CTest"
aliases: ["ctest-cmake"]
summary: "CTest is CMake's companion test runner that discovers and runs tests registered with add_test/enable_testing, reporting results locally and via CDash-style dashboards in CI."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "testing", "unit-testing", "cli-first", "ci-cd", "local-first", "compiler"]
maintainer:
  name: "Kitware"
  type: "company"
  url: "https://cmake.org"
links:
  official_site: "https://cmake.org"
  documentation: "https://cmake.org/cmake/help/latest/manual/ctest.1.html"
  repository: "https://github.com/Kitware/CMake"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: BSD-3-Clause
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Free command shipped with CMake; no single SPDX licence is pinned for CTest here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["C", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Ships with CMake (repository catalogued under tech:cmake); tests registered in CMakeLists run via ctest --test-dir build."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.5.1"
  lts: null
  tracked_majors: [{"major": "4", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "CMake C/C++ projects needing one CI command (ctest) to run unit/integration suites from the build tree."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Non-CMake build systems, where the native runner (Cargo Test, Go Testing, JUnit Platform) is the direct fit."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Test registration lives in CMake config time; generated test lists can drift from IDE/discovered lists if configuration is stale."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:cmake"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "CTest is the test runner companion shipped with CMake; projects register tests from CMakeLists.txt."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:googletest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "GoogleTest executables registered with CMake are discovered and run through CTest/gtests integration."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:catch2"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Catch2 test executables built with CMake can be registered with CTest for unified test execution."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["local_test_execution", "workspace_read", "workspace_write"]
  trust_notes: "CTest executes registered test binaries locally; run untrusted builds only in isolated CI and pin CMake/CTest versions."
evidence:
  - id: "ev-001"
    claim: "CTest is the command-line test runner shipped with CMake by Kitware; no SPDX licence is pinned for CTest here."
    source_url: "https://cmake.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official CMake documentation describes the ctest command, test registration, labels/fixtures, and dashboard reporting."
    source_url: "https://cmake.org/cmake/help/latest/manual/ctest.1.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 4.5.1 confirmed via CTest ships as part of CMake and version-matches it; official CMake download page 'Latest Release (4.5.1)' (wave 1 evidence for tech:cmake). (accessed 2026-12-12)."
    source_url: https://cmake.org/download/
    source_tier: tier1_official_primary
    version_scope: "4.5.1"
    observed_at: '2026-12-12'
  - id: "ev-004"
    claim: "Official Kitware/CMake repository contains the CMake source tree, which includes the CTest test runner."
    source_url: "https://github.com/Kitware/CMake"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable CMake/CTest version was not pinned here (see tech:cmake); pin the CMake version per project."
  - "CTest dashboard/CDash submission endpoints and drop-site terms vary by project; verify before submitting results."
spec:
  interface: "cli"
  install_methods: ["package_manager", "cmake_distribution"]
  primary_workflows: ["test_discovery", "test_running", "ci_test_gate", "dashboard_reporting"]
  config_files: ["CTestTestfile.cmake"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# CTest

## Overview
CTest is the testing companion to CMake. Projects call `enable_testing()` and `add_test()` (directly or via integrations such as GoogleTest's `gtest_discover_tests`) in CMakeLists; `ctest` then discovers tests from the generated `CTestTestfile.cmake`, runs them in parallel with labels/fixtures/timeouts, and can submit results to a CDash dashboard.

## When to use
- CMake C/C++ projects needing one CI command (ctest) to run unit/integration suites from the build tree.
- Dashboards/nightly builds that submit labelled test results with fixtures and resource limits.

## When to avoid
- Non-CMake build systems, where the native runner (Cargo Test, Go Testing, JUnit Platform) is the direct fit.
- Authoring test logic itself; CTest runs registered tests, it does not replace GoogleTest/Catch2/Unity assertions.

## Installation and setup
Install CMake (CTest ships with it) and configure a build tree:

```bash
# Install CMake for your OS (kitware package / cmake.org download)
cmake --version
cmake -S . -B build
```

Most package managers provide `cmake` (which includes `ctest`); verify `ctest --version` matches your pinned CMake generation.

## Configuration and usage
Register tests in CMakeLists and run them through CTest:

```cmake
enable_testing()
add_executable(calculator_test tests/calculator_test.cpp)
add_test(NAME calculator COMMAND calculator_test)
set_tests_properties(calculator PROPERTIES LABELS "unit" TIMEOUT 60)
```

```bash
ctest --test-dir build --output-on-failure -j4
ctest --test-dir build -L unit          # labelled subset
```

Use `ctest -S <dashboard script>` for CDash submissions only with an approved drop site; keep local `ctest` as the CI gate regardless of dashboard use.

## Limitations and trade-offs
- Test registration lives in CMake config time; generated test lists can drift from IDE/discovered lists if configuration is stale.
- CTest orchestrates processes but adds no assertions, mocks, or fixtures beyond labels/resources/fixtures metadata.

## Security and trust
- CTest executes every registered test binary with local privileges; treat untrusted build trees as code execution.
- Dashboard submissions send test logs to the configured CDash site; scrub secrets/paths before submitting.

## Version notes
- CMake/CTest minors change test properties and parallel scheduling; pin the CMake version and re-run a labelled smoke subset after upgrades.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | CTest is the command-line test runner shipped with CMake by Kitware; no SPDX licence is pinned for CTest here. | https://cmake.org | 2026-12-11 |
| `ev-002` | Official CMake documentation describes the ctest command, test registration, labels/fixtures, and dashboard reporting. | https://cmake.org/cmake/help/latest/manual/ctest.1.html | 2026-12-11 |

**Unknowns:** Exact latest stable CMake/CTest version was not pinned here (see tech:cmake); pin the CMake version per project. CTest dashboard/CDash submission endpoints and drop-site terms vary by project; verify before submitting results.
