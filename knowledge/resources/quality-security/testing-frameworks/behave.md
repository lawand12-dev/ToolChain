---
schema_version: "2.0.0"
id: "tech:behave"
record_revision: 2
kind: "library"
name: "Behave (Python BDD)"
aliases: []
summary: "Behave is a Python behaviour-driven development framework that runs plain-text Gherkin scenarios (.feature files) as executable acceptance tests against Python step definitions."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "python", "testing", "ci-cd", "local-first"]
maintainer: {name: "Behave contributors", type: "community", url: "https://github.com/behave/behave"}
external_ids:
  github_repo: "behave/behave"
links:
  official_site: null
  documentation: "https://behave.readthedocs.io/en/stable/"
  repository: "https://github.com/behave/behave"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/behave/behave/security/advisories"
license: {spdx: "BSD-2-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-2-Clause open-source Python BDD framework distributed via PyPI.", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Runs Gherkin feature files against Python step implementations with fixtures/hooks, configured via behave.ini/setup.cfg and CLI flags."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.3.3"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2011-12-05"
fit:
  use_when:
    - statement: "Python teams writing acceptance tests as readable Gherkin scenarios shared with non-programmers, executed against step code in CI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Unit-test needs (use pytest-style tests) and browser-heavy E2E where a dedicated driver framework fits better; Behave asserts through your step code, it is not a browser driver."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Human-readable executable specifications and Python-native steps, at the cost of maintaining the feature/step layer and avoiding brittle UI-level scenarios."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:cucumber", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Compare Behave's Python Gherkin runner with Cucumber's cross-language BDD runners when the stack is not Python-only.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:python", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Behave step definitions, fixtures, and hooks are Python code executed by the project's Python interpreter/venv.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: tech:colorama
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:tomli
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:toml
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:build
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:tox
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:virtualenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:invoke
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:chardet
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["local_test_execution"]
  trust_notes: "Behave executes feature steps and hooks with local Python privileges; run untrusted repositories only in isolated CI and pin the version beside requirements."
evidence:
  - {id: "ev-001", claim: "Behave is released under the BSD 2-clause license (LICENSE file in the official repository).", source_url: "https://github.com/behave/behave", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Behave documentation describes Gherkin feature files, step definitions, fixtures, and CLI/configuration options.", source_url: "https://behave.readthedocs.io/en/stable/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official behave/behave release v1.3.3 confirms latest stable version 1.3.3.", source_url: "https://github.com/behave/behave/releases/tag/v1.3.3", source_tier: "tier1_official_primary", version_scope: "1.3.3", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official behave/behave releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/behave/behave/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official behave/behave pyproject.toml at v1.3.3 declares colorama as a dependency of behave@1.3.3."
    source_url: "https://github.com/behave/behave/blob/v1.3.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official behave/behave pyproject.toml at v1.3.3 declares tomli as a dependency of behave@1.3.3."
    source_url: "https://github.com/behave/behave/blob/v1.3.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official behave/behave pyproject.toml at v1.3.3 declares toml as a dependency of behave@1.3.3."
    source_url: "https://github.com/behave/behave/blob/v1.3.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official behave/behave pyproject.toml at v1.3.3 declares build as a dependency of behave@1.3.3."
    source_url: "https://github.com/behave/behave/blob/v1.3.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official behave/behave pyproject.toml at v1.3.3 declares coverage as a dependency of behave@1.3.3."
    source_url: "https://github.com/behave/behave/blob/v1.3.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official behave/behave pyproject.toml at v1.3.3 declares pytest as a dependency of behave@1.3.3."
    source_url: "https://github.com/behave/behave/blob/v1.3.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official behave/behave pyproject.toml at v1.3.3 declares pytest-cov as a dependency of behave@1.3.3."
    source_url: "https://github.com/behave/behave/blob/v1.3.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official behave/behave pyproject.toml at v1.3.3 declares tox as a dependency of behave@1.3.3."
    source_url: "https://github.com/behave/behave/blob/v1.3.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official behave/behave pyproject.toml at v1.3.3 declares virtualenv as a dependency of behave@1.3.3."
    source_url: "https://github.com/behave/behave/blob/v1.3.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official behave/behave pyproject.toml at v1.3.3 declares invoke as a dependency of behave@1.3.3."
    source_url: "https://github.com/behave/behave/blob/v1.3.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official behave/behave pyproject.toml at v1.3.3 declares ruff as a dependency of behave@1.3.3."
    source_url: "https://github.com/behave/behave/blob/v1.3.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official behave/behave pyproject.toml at v1.3.3 declares sphinx as a dependency of behave@1.3.3."
    source_url: "https://github.com/behave/behave/blob/v1.3.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official behave/behave pyproject.toml at v1.3.3 declares chardet as a dependency of behave@1.3.3."
    source_url: "https://github.com/behave/behave/blob/v1.3.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Behave version was not pinned in this entry; check PyPI/GitHub releases before pinning."
  - "Step/world APIs and config keys evolve between majors; verify hooks/fixtures for the pinned version."
spec:
  package_ecosystem: "PyPI"
  package_name: "behave"
  install_command: "pip install behave"
  module_formats: ["wheel"]
  runtime_requirements: "Python (see pinned Behave version requirements)"
  typescript_types: null
  zero_dependencies: null
---

# Behave (Python BDD)

## Overview
Behave is a Python behaviour-driven development (BDD) framework. Tests are written as plain-text Gherkin in `.feature` files (`Feature`, `Scenario`, `Given/When/Then`), and Python step definitions bind those sentences to executable code operating on a per-scenario context object. Behave provides fixtures/hooks (environment setup/teardown), tags for selecting scenario subsets, formatters/reporters, and configuration via `behave.ini`/`setup.cfg`, making scenarios runnable locally and in CI as acceptance tests.

## When to use
- Python teams writing acceptance tests as readable Gherkin scenarios shared with non-programmers, executed against step code in CI.
- Acceptance/BDD suites in Python projects where product wording in Gherkin doubles as documentation, driven through API/service-level steps.

## When to avoid
- Unit-test needs (use pytest-style tests) and browser-heavy E2E where a dedicated driver framework fits better; Behave asserts through your step code, it is not a browser driver.
- Fine-grained unit tests (direct function calls are faster and clearer) and full browser automation without pairing steps with a driver library.

## Installation and setup
Install Behave into the project venv and run the feature directory:

```bash
pip install behave
behave features/   # executes .feature scenarios via Python step definitions
```

Pin Behave in requirements/lockfiles with the test suite; keep step code in `features/steps/` and shared fixtures in `features/environment.py` per pinned docs.

## Configuration and usage
Write scenarios in Gherkin and bind steps in Python:

```gherkin
Feature: Shopping cart
  Scenario: Add an item
    Given an empty cart
    When I add "book"
    Then the cart contains 1 item
```

Keep steps thin (call application/API helpers, assert outcomes) so scenarios stay readable and steps reusable across features.

## Limitations and trade-offs
- Human-readable executable specifications and Python-native steps, at the cost of maintaining the feature/step layer and avoiding brittle UI-level scenarios.
- Value depends on step-code quality: duplicated, UI-coupled, or state-leaking steps make suites slow and brittle despite readable feature files.

## Security and trust
- Behave executes feature steps and hooks with local Python privileges; run untrusted repositories only in isolated CI and pin the version beside requirements.
- Behave runs steps/hooks with full local Python privileges; sandbox untrusted repos in CI and review environment hooks before execution, as with any test runner.

## Version notes
- Behave majors refresh step/context APIs and config handling; pin the version, run the full suite on upgrade, and check deprecated hook/step signatures.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Behave is released under the BSD 2-clause license (LICENSE file in the official repository). | https://github.com/behave/behave | 2026-12-11 |
| `ev-002` | Official Behave documentation describes Gherkin feature files, step definitions, fixtures, and CLI/configuration options. | https://behave.readthedocs.io/en/stable/ | 2026-12-11 |

**Unknowns:** Exact latest stable Behave version was not pinned in this entry; check PyPI/GitHub releases before pinning. Step/world APIs and config keys evolve between majors; verify hooks/fixtures for the pinned version.
