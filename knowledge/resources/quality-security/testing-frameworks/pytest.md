---
schema_version: 2.0.0
id: tech:pytest
record_revision: 3
kind: developer_tool
name: Pytest
aliases:
- py-test
- pytest-dev
summary: 'Python''s dominant test framework: assertion rewriting, fixture system with dependency injection, rich plugin ecosystem (asyncio, cov, xdist), and parametrized tests over plain functions.'
primary_category: quality-security
subcategory: testing-frameworks
tags:
- open-source
- testing
- python
- cli-first
- ci-cd
maintainer:
  name: pytest-dev
  type: community
  url: https://pytest.org
external_ids:
  pypi_package: pytest
  purl: pkg:pypi/pytest
  github_repo: pytest-dev/pytest
  context7_id: /pytest-dev/pytest
links:
  official_site: https://pytest.org
  documentation: https://docs.pytest.org/en/stable/
  repository: https://github.com/pytest-dev/pytest
  changelog: https://github.com/pytest-dev/pytest/releases
  security_advisories: https://github.com/pytest-dev/pytest/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source framework; plugins carry their own licenses.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
languages:
- Python
software_status:
  state: active
  replaced_by: null
  note: Pytest 9.2.0 verified on 2026-12-11 from GitHub releases/latest; MIT confirmed via GitHub license endpoint.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 9.2.0
  lts: null
  tracked_majors:
  - major: '9'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You write Python tests and want plain assert-based tests, powerful fixtures, parametrization, and hundreds of maintenance-mode plugins (coverage, xdist, django/anyio).
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Your suite is tiny enough that unittest suffices and you refuse extra dependencies.
    evidence_ids:
    - ev-002
  - statement: You need browser E2E automation (use Playwright) — pytest drives Python-level tests, not engines.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Expressiveness and ecosystem depth, traded against plugin supply-chain surface and magic (assertion rewriting, fixture scopes) that can confuse newcomers.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:playwright
  relation: works_with
  source_version_range: '>=9.0'
  target_version_range: '>=1.40'
  conditions: pytest-playwright runs browser E2E in Python suites alongside unit/integration tests.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:python
  relation: works_with
  source_version_range: '>=9.0'
  target_version_range: '>=3.10'
  conditions: Python-native test framework distributed via PyPI; config in pyproject.toml/pytest.ini.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:vitest
  relation: alternative_to
  source_version_range: '>=9.0'
  target_version_range: '>=3.0'
  conditions: 'Cross-language analogue: Vitest is the JS/TS counterpart with a similar fixture/assertion-first philosophy.'
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: pypi
  openssf_scorecard: 7.9
  permissions_required:
  - filesystem_read_write
  - network_outbound
  trust_notes: Pytest loads conftest.py and plugins from the repo with full privileges; only run suites from trusted checkouts, pin plugin versions, and isolate test credentials (test DBs must never point at production).
evidence:
- id: ev-001
  claim: Pytest 9.2.0 is the latest GitHub release of pytest-dev/pytest (2026-10-27) and the repository is MIT-licensed.
  source_url: https://github.com/pytest-dev/pytest/releases
  source_tier: tier1_official_primary
  version_scope: 9.2.0
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official pytest docs describe fixtures, parametrization, assertion rewriting, plugins, markers, and configuration (pyproject/pytest.ini).
  source_url: https://docs.pytest.org/en/stable/
  source_tier: tier1_official_primary
  version_scope: 9.x
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official pytest-dev/pytest LICENSE file presents the MIT terms governing the project codebase."
  source_url: "https://github.com/pytest-dev/pytest/blob/main/LICENSE"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Plugin compatibility across pytest majors (9.x) should be verified per plugin before upgrading pinned environments.
spec:
  interface: cli
  install_methods:
  - pip
  - uv
  - conda
  primary_workflows:
  - unit-testing
  - integration-testing
  - parametrized-testing
  - fixture-driven-testing
  config_files:
  - pyproject.toml [tool.pytest.ini_options]
  - pytest.ini
  - conftest.py
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Pytest

## Overview
Pytest is the dominant Python test framework. Tests are plain functions using bare `assert` (rewritten at import for rich introspection), shared setup/teardown is expressed as composable fixtures with dependency injection and scopes, and cases multiply via `@pytest.mark.parametrize`. A mature plugin ecosystem adds coverage, parallel xdist execution, async support, and framework integrations.

## When to use
- Default choice for Python unit/integration suites of any size.
- Suites needing database/service fixtures, tmp dirs, monkeypatching, or parametrized matrices.
- CI parallelization with `pytest-xdist` and coverage gates with `pytest-cov`.

## When to avoid
- Browser E2E as the primary layer (use Playwright; pytest-playwright is a Python binding).
- Environments that forbid third-party test dependencies entirely (stdlib `unittest` remains available).

## Installation and setup
```bash
pip install "pytest==9.2.0" pytest-cov pytest-xdist
pytest --version
```

## Configuration and usage
Configure in `pyproject.toml`:

```toml
[tool.pytest.ini_options]
testpaths = ["tests"]
addopts = "-q --strict-markers --cov=src/mypkg --cov-report=term-missing"
markers = ["slow: marks tests as slow"]
pythonpath = ["src"]
```

Write tests with fixtures and parametrization:

```python
import pytest

@pytest.fixture
def client():
    return make_test_client()

@pytest.mark.parametrize("kind,expected", [("database", True), ("framework", False)])
def test_is_database(kind, expected):
    assert is_database(kind) is expected
```

Run: `pytest`, `pytest -k catalog -x`, `pytest -n auto` (xdist).

## Limitations and trade-offs
- `conftest.py` and plugins execute with full local privileges — treat test code like production code supply-chain-wise.
- Fixture scope/order mistakes cause subtle cross-test contamination; prefer function-scoped fixtures unless profiling says otherwise.
- Major upgrades (9.x) can break old plugins — pin and smoke-test.

## Security and trust
- Never point test fixtures at production databases/APIs; use ephemeral testcontainers/databases with throwaway credentials.
- Pin pytest + plugins in lockfiles (`uv.lock`/`requirements.txt` with hashes where feasible).

## Version notes
- `9.2.0` is the latest verified stable release (2026-10-27, observed 2026-12-11).
- Pytest follows semver-ish discipline with deprecation cycles; read upgrade notes per major.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `9.2.0` and `MIT` license | GitHub pytest-dev/pytest releases + license | 2026-12-11 |
| `ev-002` | Fixtures, parametrization, plugins, config | docs.pytest.org | 2026-12-11 |

**Unknowns:** Verify plugin compatibility before moving pinned environments across pytest majors.
