---
schema_version: "2.0.0"
id: "tech:tox"
record_revision: 2
kind: "library"
name: "tox"
aliases: []
summary: "tox is a Python test automation frontend that creates isolated virtual environments and runs configured test, lint, and build commands across multiple Python versions in local and CI runs."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "python", "testing", "ci-cd", "local-first"]
maintainer: {name: "tox contributors", type: "community", url: "https://github.com/tox-dev/tox"}
external_ids:
  github_repo: "tox-dev/tox"
links:
  official_site: "https://tox.wiki/"
  documentation: "https://tox.wiki/en/latest/"
  repository: "https://github.com/tox-dev/tox"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/tox-dev/tox/security/advisories"
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT-licensed open-source Python test automation frontend distributed via PyPI.", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Runs configured environments (testenv) in isolated virtualenvs from tox.ini/pyproject.toml, standardising how the same commands run locally and in CI."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.68.3"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2010-07-12'
    - major: '1'
      status: eol
      released_at: '2011-05-28'
      snapshot_path: "knowledge/versions/tech-tox/1.md"
      migration_url: "https://pypi.org/pypi/tox/json"
    - major: '2'
      status: eol
      released_at: '2015-05-12'
      snapshot_path: "knowledge/versions/tech-tox/2.md"
      migration_url: "https://pypi.org/pypi/tox/json"
    - major: '3'
      status: unknown
      released_at: '2018-04-02'
    - major: '4'
      status: current
      released_at: '2022-12-07'
fit:
  use_when:
    - statement: "Python projects needing reproducible test/lint/build matrices across several Python versions and environments, defined once in tox.ini or pyproject.toml and run identically in CI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Single-environment quick test runs where invoking the test runner directly in an existing venv is faster and simpler, and non-Python projects."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Hermetic, reproducible multi-version environments and CI parity, at the cost of environment creation time and keeping tox configuration/deps in sync with the project."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:pytest", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "tox testenv commands commonly invoke pytest inside the isolated environments tox creates.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:python", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "tox creates per-environment virtualenvs for the Python interpreters named in project configuration.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: tech:cachetools
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:colorama
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:filelock
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:platformdirs
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:tomli-w
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:virtualenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:argcomplete
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pytest-mock
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["local_test_execution", "workspace_read"]
  trust_notes: "tox creates virtualenvs and executes the commands/deps declared in tox.ini/pyproject.toml with local privileges; review that configuration and pin deps, and run untrusted repos only in isolated CI."
evidence:
  - {id: "ev-001", claim: "tox is released on GitHub under the MIT license.", source_url: "https://github.com/tox-dev/tox", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official tox documentation describes isolated environments, tox.ini/pyproject.toml configuration, and running test commands across environments locally and in CI.", source_url: "https://tox.wiki/en/latest/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official tox-dev/tox release 4.68.3 confirms latest stable version 4.68.3.", source_url: "https://github.com/tox-dev/tox/releases/tag/4.68.3", source_tier: "tier1_official_primary", version_scope: "4.68.3", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official tox-dev/tox releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/tox-dev/tox/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official tox-dev/tox pyproject.toml at 4.68.4 declares cachetools as a dependency of tox@4.68.4."
    source_url: "https://github.com/tox-dev/tox/blob/4.68.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official tox-dev/tox pyproject.toml at 4.68.4 declares colorama as a dependency of tox@4.68.4."
    source_url: "https://github.com/tox-dev/tox/blob/4.68.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official tox-dev/tox pyproject.toml at 4.68.4 declares filelock as a dependency of tox@4.68.4."
    source_url: "https://github.com/tox-dev/tox/blob/4.68.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official tox-dev/tox pyproject.toml at 4.68.4 declares packaging as a dependency of tox@4.68.4."
    source_url: "https://github.com/tox-dev/tox/blob/4.68.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official tox-dev/tox pyproject.toml at 4.68.4 declares platformdirs as a dependency of tox@4.68.4."
    source_url: "https://github.com/tox-dev/tox/blob/4.68.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official tox-dev/tox pyproject.toml at 4.68.4 declares tomli-w as a dependency of tox@4.68.4."
    source_url: "https://github.com/tox-dev/tox/blob/4.68.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official tox-dev/tox pyproject.toml at 4.68.4 declares virtualenv as a dependency of tox@4.68.4."
    source_url: "https://github.com/tox-dev/tox/blob/4.68.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official tox-dev/tox pyproject.toml at 4.68.4 declares argcomplete as a dependency of tox@4.68.4."
    source_url: "https://github.com/tox-dev/tox/blob/4.68.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official tox-dev/tox pyproject.toml at 4.68.4 declares pytest-mock as a dependency of tox@4.68.4."
    source_url: "https://github.com/tox-dev/tox/blob/4.68.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official tox-dev/tox pyproject.toml at 4.68.4 declares pytest as a dependency of tox@4.68.4."
    source_url: "https://github.com/tox-dev/tox/blob/4.68.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official tox-dev/tox releases page lists releases with publication dates used for lifecycle classification of tracked majors."
    source_url: "https://github.com/tox-dev/tox/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable tox version was not pinned in this entry; check PyPI/GitHub releases before pinning."
  - "Configuration keys and plugin APIs evolve between tox majors; verify testenv options for the pinned version."
spec:
  package_ecosystem: "PyPI"
  package_name: "tox"
  install_command: "pip install tox"
  module_formats: ["wheel"]
  runtime_requirements: "Python (see pinned tox version requirements)"
  typescript_types: null
  zero_dependencies: null
---

# tox

## Overview
tox automates and standardises testing for Python projects. It reads configuration from `tox.ini` or `pyproject.toml`, creates an isolated virtual environment per configured environment (for example per Python version or per task such as lint/docs), installs each environment's declared dependencies, and runs its commands. The same `tox` invocation therefore reproduces local runs in CI, instead of depending on whatever happens to be installed on a developer machine.

## When to use
- Python projects needing reproducible test/lint/build matrices across several Python versions and environments, defined once in tox.ini or pyproject.toml and run identically in CI.
- Libraries supporting multiple Python versions, and teams wanting CI/local parity for test, lint, type-check, and packaging commands.

## When to avoid
- Single-environment quick test runs where invoking the test runner directly in an existing venv is faster and simpler, and non-Python projects.
- One-off local test runs against an already-prepared environment; tox's isolation and dependency installation add minutes that a direct runner invocation avoids.

## Installation and setup
Install tox and check the version before configuring environments:

```bash
pip install tox
tox --version
```

Define environments in `tox.ini` (or the `[tool.tox]` section in `pyproject.toml`); tox creates each environment under `.tox/` on first run.

## Configuration and usage
A minimal tox configuration running pytest on one interpreter plus a lint environment:

```ini
[tox]
envlist = py312, lint

[testenv]
deps = pytest
commands = pytest

[testenv:lint]
deps = ruff
commands = ruff check src
```

Run `tox run` for the default envlist or `tox run -e lint` for a single environment, per pinned-version docs.

## Limitations and trade-offs
- Hermetic, reproducible multi-version environments and CI parity, at the cost of environment creation time and keeping tox configuration/deps in sync with the project.
- Environment creation and dependency installs make cold runs slow; cached `.tox/` environments and lockfiles mitigate this, and stale environments must be recreated after dependency changes.

## Security and trust
- tox creates virtualenvs and executes the commands/deps declared in tox.ini/pyproject.toml with local privileges; review that configuration and pin deps, and run untrusted repos only in isolated CI.
- tox configuration is executable code (deps plus commands run with your privileges); treat `tox.ini`/`pyproject.toml` from untrusted repositories like a build script and sandbox first runs.

## Version notes
- tox majors change configuration handling and plugin APIs; pin tox together with plugin/deps versions, recreate environments on upgrade, and re-run the full envlist.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | tox is released on GitHub under the MIT license. | https://github.com/tox-dev/tox | 2026-12-11 |
| `ev-002` | Official tox documentation describes isolated environments, tox.ini/pyproject.toml configuration, and running test commands across environments locally and in CI. | https://tox.wiki/en/latest/ | 2026-12-11 |

**Unknowns:** Exact latest stable tox version was not pinned in this entry; check PyPI/GitHub releases before pinning. Configuration keys and plugin APIs evolve between tox majors; verify testenv options for the pinned version.
